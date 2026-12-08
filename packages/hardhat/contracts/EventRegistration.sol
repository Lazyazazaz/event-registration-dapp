// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract EventRegistration {
    mapping(address => bool) private participants;
    uint256 private participantCount;

    event ParticipantRegistered(address indexed participant);

    function register() external {
        require(!participants[msg.sender], "Already registered");

        participants[msg.sender] = true;
        participantCount++;

        emit ParticipantRegistered(msg.sender);
    }

    function isRegistered(address participant)
        external view returns (bool)
    {
        return participants[participant];
    }

    function getParticipantCount() external view returns (uint256) {
        return participantCount;
    }
}