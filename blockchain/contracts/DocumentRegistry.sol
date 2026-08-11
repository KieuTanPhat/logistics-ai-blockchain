// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract DocumentRegistry {
    struct DocumentRecord {
        string documentId;
        string documentHash;
        uint256 timestamp;
        address uploader;
        bool exists;
    }

    mapping(string => DocumentRecord) private records;

    event DocumentRegistered(
        string indexed documentId,
        string documentHash,
        uint256 timestamp,
        address indexed uploader
    );

    function registerDocument(string calldata documentId, string calldata documentHash) external {
        require(bytes(documentId).length > 0, "documentId required");
        require(bytes(documentHash).length > 0, "documentHash required");
        require(!records[documentId].exists, "document already registered");

        records[documentId] = DocumentRecord({
            documentId: documentId,
            documentHash: documentHash,
            timestamp: block.timestamp,
            uploader: msg.sender,
            exists: true
        });

        emit DocumentRegistered(documentId, documentHash, block.timestamp, msg.sender);
    }

    function getDocument(string calldata documentId) external view returns (DocumentRecord memory) {
        require(records[documentId].exists, "document not found");
        return records[documentId];
    }

    function verifyDocument(string calldata documentId, string calldata documentHash) external view returns (bool) {
        if (!records[documentId].exists) {
            return false;
        }

        return keccak256(bytes(records[documentId].documentHash)) == keccak256(bytes(documentHash));
    }
}

