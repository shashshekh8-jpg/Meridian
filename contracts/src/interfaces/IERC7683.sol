// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

struct ResolvedCrossChainOrder {
    address settlementContract;
    address swapper;
    uint256 nonce;
    uint32 originChainId;
    uint32 destinationChainId;
    uint32 openDeadline;
    uint32 fillDeadline;
    bytes32 orderIdentifier;
}

interface IERC7683 {
    function resolveOrder(bytes calldata order, bytes calldata fillerData) external view returns (ResolvedCrossChainOrder memory);
}
