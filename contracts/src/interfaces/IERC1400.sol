// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

interface IERC1400 {
    function operatorTransferByPartition(bytes32 partition, address from, address to, uint256 value, bytes calldata data, bytes calldata operatorData) external;
    function balanceOfByPartition(bytes32 partition, address account) external view returns (uint256);
}
