// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract ProofOfExistence {
    struct Proof {
        uint256 timestamp;
        address submitter;
    }
    mapping(bytes32 => Proof) public proofs;

    event ProofSubmitted(bytes32 indexed hash, address indexed submitter, uint256 timestamp);

    function submitProof(bytes32 hash) external {
        require(proofs[hash].timestamp == 0, "Proof already exists");
        proofs[hash] = Proof(block.timestamp, msg.sender);
        emit ProofSubmitted(hash, msg.sender, block.timestamp);
    }

    function verifyProof(bytes32 hash) external view returns (bool exists, uint256 timestamp, address submitter) {
        Proof memory proof = proofs[hash];
        exists = proof.timestamp != 0;
        timestamp = proof.timestamp;
        submitter = proof.submitter;
    }
}
