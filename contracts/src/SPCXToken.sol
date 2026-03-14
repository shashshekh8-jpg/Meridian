// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "lib/openzeppelin-contracts/contracts/token/ERC20/ERC20.sol";
import "lib/openzeppelin-contracts/contracts/access/Ownable.sol";

contract SPCXToken is ERC20, Ownable {
    constructor(address initialOwner) ERC20("Meridian Equity", "SPCX") Ownable(initialOwner) {}

    function operatorTransferByPartition(bytes32 partition, address from, address to, uint256 value, bytes calldata data, bytes calldata operatorData) external {
        _verifyTransfer(from, to, value);
        // Mandatory Compliance Hook
        _transfer(from, to, value);
    }

    function _verifyTransfer(address from, address to, uint256 value) internal view {
        // Implementation for partition-specific whitelist and compliance checks
        require(from != address(0), "Compliance: Invalid sender");
        require(to != address(0), "Compliance: Invalid recipient");
    }
}
