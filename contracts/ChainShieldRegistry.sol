// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title ChainShield Registry
/// @author MANO G · Rathinam Technical Campus
/// @notice A public, tamper-proof registry of victim-reported fraud wallets.
/// @dev Reports are append-only: there is deliberately NO function to edit or
///      delete a report, not even for the owner. A moderator can only attach a
///      review status (UnderReview / Verified / Disputed). Every report is
///      hash-chained to the previous one, so tampering with history would
///      break every later hash. Amounts are recorded in whole rupees (INR),
///      exactly as victims report them — they are evidence, not payments.
///      This contract never holds or moves money and never promises recovery.
contract ChainShieldRegistry {
    // ───────────────────────── Types ─────────────────────────

    enum RiskLevel {
        None,
        Watch,
        High,
        Critical
    }

    enum ReportStatus {
        UnderReview,
        Verified,
        Disputed
    }

    enum Recommendation {
        NoRecord, // not reported yet — NOT the same as "safe"
        Caution, // reported, under review
        DoNotSend // verified / repeated reports
    }

    struct Report {
        uint256 id;
        bytes32 walletKey;
        string wallet;
        string chain;
        string scamType;
        uint256 amountLost; // whole rupees (INR), as reported by the victim
        address reporter;
        uint256 reportedAt; // block timestamp
        bytes32 evidenceHash; // SHA-256 of the off-chain evidence/story (optional)
        bytes32 previousHash; // hash of the previous report (hash chain)
        bytes32 reportHash; // this report's seal
        ReportStatus status;
    }

    struct WalletRecord {
        bool exists;
        string wallet;
        string chain;
        uint256 reportCount;
        uint256 verifiedCount;
        uint256 totalLoss; // whole rupees (INR)
        uint256 firstReportedAt;
        uint256 lastReportedAt;
    }

    // ───────────────────────── State ─────────────────────────

    address public owner;
    mapping(address => bool) public moderators;

    Report[] private _reports;
    mapping(bytes32 => WalletRecord) private _wallets;
    mapping(bytes32 => uint256[]) private _walletReportIds;
    /// @dev One report per reporter per wallet — stops report-count spam.
    mapping(bytes32 => mapping(address => bool)) private _hasReported;

    /// @notice Hash of the most recent report; the head of the evidence chain.
    bytes32 public lastReportHash;

    // ───────────────────────── Events ────────────────────────

    event FraudReported(
        uint256 indexed reportId,
        bytes32 indexed walletKey,
        string wallet,
        string chain,
        address indexed reporter,
        uint256 amountLost,
        bytes32 reportHash,
        uint256 reportedAt
    );
    event ReportStatusUpdated(uint256 indexed reportId, ReportStatus status, address indexed moderator);
    event ModeratorUpdated(address indexed moderator, bool enabled);
    event OwnershipTransferred(address indexed previousOwner, address indexed newOwner);

    // ──────────────────────── Modifiers ──────────────────────

    modifier onlyOwner() {
        require(msg.sender == owner, "ChainShield: not owner");
        _;
    }

    modifier onlyModerator() {
        require(msg.sender == owner || moderators[msg.sender], "ChainShield: not moderator");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    // ──────────────────────── Reporting ──────────────────────

    /// @notice Report a fraud wallet. The report is permanent and public.
    /// @param wallet The scam wallet address/identifier (any chain, as text).
    /// @param chain Chain name, e.g. "Ethereum", "Bitcoin", "Tron", "Solana".
    /// @param scamType Short category, e.g. "Fake investment group".
    /// @param amountLost Amount lost in whole rupees (0 if none/unknown).
    /// @param evidenceHash SHA-256 of the evidence/story kept off-chain,
    ///        or bytes32(0) if none. Personal details must never go on-chain.
    /// @return reportId The id of the sealed report.
    function reportFraudWallet(
        string calldata wallet,
        string calldata chain,
        string calldata scamType,
        uint256 amountLost,
        bytes32 evidenceHash
    ) external returns (uint256 reportId) {
        require(bytes(wallet).length >= 8 && bytes(wallet).length <= 128, "ChainShield: bad wallet");
        require(bytes(chain).length >= 1 && bytes(chain).length <= 32, "ChainShield: bad chain");
        require(bytes(scamType).length >= 1 && bytes(scamType).length <= 64, "ChainShield: bad scam type");

        bytes32 key = walletKeyFor(wallet, chain);
        require(!_hasReported[key][msg.sender], "ChainShield: already reported by you");
        _hasReported[key][msg.sender] = true;

        reportId = _reports.length;
        bytes32 reportHash = keccak256(
            abi.encode(reportId, key, msg.sender, amountLost, evidenceHash, block.timestamp, lastReportHash)
        );

        _reports.push(
            Report({
                id: reportId,
                walletKey: key,
                wallet: wallet,
                chain: chain,
                scamType: scamType,
                amountLost: amountLost,
                reporter: msg.sender,
                reportedAt: block.timestamp,
                evidenceHash: evidenceHash,
                previousHash: lastReportHash,
                reportHash: reportHash,
                status: ReportStatus.UnderReview
            })
        );
        lastReportHash = reportHash;
        _walletReportIds[key].push(reportId);
        _touchWallet(key, wallet, chain, amountLost);
        _emitReported(reportId);
    }

    function _touchWallet(bytes32 key, string calldata wallet, string calldata chain, uint256 amountLost) internal {
        WalletRecord storage record = _wallets[key];
        if (!record.exists) {
            record.exists = true;
            record.wallet = wallet;
            record.chain = chain;
            record.firstReportedAt = block.timestamp;
        }
        record.reportCount += 1;
        record.totalLoss += amountLost;
        record.lastReportedAt = block.timestamp;
    }

    function _emitReported(uint256 reportId) internal {
        Report storage r = _reports[reportId];
        emit FraudReported(
            r.id, r.walletKey, r.wallet, r.chain, r.reporter, r.amountLost, r.reportHash, r.reportedAt
        );
    }

    // ───────────────────────── Checking ──────────────────────

    /// @notice The registry key for a wallet. EVM (0x…) addresses are
    ///         lower-cased so checksum casing can never hide a report;
    ///         other chains keep exact case (Base58 is case-sensitive).
    function walletKeyFor(string memory wallet, string memory chain) public pure returns (bytes32) {
        return keccak256(abi.encodePacked(chain, ":", _normalize(wallet)));
    }

    /// @notice Check a wallet before sending money. Free, read-only, forever.
    function checkWallet(string calldata wallet, string calldata chain)
        external
        view
        returns (
            bool reported,
            RiskLevel risk,
            Recommendation recommendation,
            uint256 reportCount,
            uint256 verifiedCount,
            uint256 totalLoss,
            uint256 firstReportedAt,
            uint256 lastReportedAt
        )
    {
        WalletRecord storage record = _wallets[walletKeyFor(wallet, chain)];
        reported = record.exists;
        risk = _riskLevel(record);
        recommendation = risk == RiskLevel.None
            ? Recommendation.NoRecord
            : (risk == RiskLevel.Watch ? Recommendation.Caution : Recommendation.DoNotSend);
        reportCount = record.reportCount;
        verifiedCount = record.verifiedCount;
        totalLoss = record.totalLoss;
        firstReportedAt = record.firstReportedAt;
        lastReportedAt = record.lastReportedAt;
    }

    /// @notice 0–100 risk score, matching the ChainShield check-console gauge.
    function riskScore(string calldata wallet, string calldata chain) external view returns (uint256) {
        WalletRecord storage record = _wallets[walletKeyFor(wallet, chain)];
        RiskLevel risk = _riskLevel(record);
        if (risk == RiskLevel.None) return 0;
        uint256 base = risk == RiskLevel.Critical ? 96 : (risk == RiskLevel.High ? 78 : 55);
        uint256 bonus = record.reportCount > 3 ? 3 : record.reportCount;
        uint256 score = base + bonus;
        return score > 99 ? 99 : score;
    }

    function _riskLevel(WalletRecord storage record) internal view returns (RiskLevel) {
        if (!record.exists) return RiskLevel.None;
        if (record.verifiedCount >= 3 || record.reportCount >= 10 || record.totalLoss >= 500_000) {
            return RiskLevel.Critical;
        }
        if (record.verifiedCount >= 1 || record.reportCount >= 3 || record.totalLoss >= 100_000) {
            return RiskLevel.High;
        }
        return RiskLevel.Watch;
    }

    // ──────────────────────── Reading ────────────────────────

    function totalReports() external view returns (uint256) {
        return _reports.length;
    }

    function getReport(uint256 reportId) external view returns (Report memory) {
        require(reportId < _reports.length, "ChainShield: no such report");
        return _reports[reportId];
    }

    /// @notice Page of reports, oldest first. `limit` is capped at 50.
    function getReportsPage(uint256 offset, uint256 limit) external view returns (Report[] memory page) {
        if (limit > 50) limit = 50;
        if (offset >= _reports.length || limit == 0) return new Report[](0);
        uint256 end = offset + limit;
        if (end > _reports.length) end = _reports.length;
        page = new Report[](end - offset);
        for (uint256 i = offset; i < end; i++) {
            page[i - offset] = _reports[i];
        }
    }

    /// @notice Report ids recorded against one wallet, oldest first.
    function getWalletReportIds(string calldata wallet, string calldata chain, uint256 offset, uint256 limit)
        external
        view
        returns (uint256[] memory ids)
    {
        uint256[] storage all = _walletReportIds[walletKeyFor(wallet, chain)];
        if (limit > 50) limit = 50;
        if (offset >= all.length || limit == 0) return new uint256[](0);
        uint256 end = offset + limit;
        if (end > all.length) end = all.length;
        ids = new uint256[](end - offset);
        for (uint256 i = offset; i < end; i++) {
            ids[i - offset] = all[i];
        }
    }

    function hasReported(string calldata wallet, string calldata chain, address reporter)
        external
        view
        returns (bool)
    {
        return _hasReported[walletKeyFor(wallet, chain)][reporter];
    }

    // ──────────────────────── Moderation ─────────────────────
    // Moderators can label a report's review status. They can NEVER edit
    // or delete the report itself — that is the whole point of ChainShield.

    function setReportStatus(uint256 reportId, ReportStatus status) external onlyModerator {
        require(reportId < _reports.length, "ChainShield: no such report");
        Report storage report = _reports[reportId];
        if (report.status == status) return;
        WalletRecord storage record = _wallets[report.walletKey];
        if (report.status == ReportStatus.Verified && status != ReportStatus.Verified) {
            record.verifiedCount -= 1;
        } else if (report.status != ReportStatus.Verified && status == ReportStatus.Verified) {
            record.verifiedCount += 1;
        }
        report.status = status;
        emit ReportStatusUpdated(reportId, status, msg.sender);
    }

    function setModerator(address moderator, bool enabled) external onlyOwner {
        require(moderator != address(0), "ChainShield: zero address");
        moderators[moderator] = enabled;
        emit ModeratorUpdated(moderator, enabled);
    }

    function transferOwnership(address newOwner) external onlyOwner {
        require(newOwner != address(0), "ChainShield: zero address");
        emit OwnershipTransferred(owner, newOwner);
        owner = newOwner;
    }

    // ───────────────────────── Helpers ───────────────────────

    function _normalize(string memory wallet) internal pure returns (string memory) {
        bytes memory raw = bytes(wallet);
        bool isEvm = raw.length >= 2 && raw[0] == "0" && (raw[1] == "x" || raw[1] == "X");
        if (!isEvm) return wallet;
        bytes memory out = new bytes(raw.length);
        for (uint256 i = 0; i < raw.length; i++) {
            bytes1 c = raw[i];
            if (c >= "A" && c <= "Z") {
                out[i] = bytes1(uint8(c) + 32);
            } else {
                out[i] = c;
            }
        }
        return string(out);
    }
}
