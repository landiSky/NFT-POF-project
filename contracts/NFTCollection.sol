// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;


import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Strings.sol";

contract NFTCollection is ERC721, Ownable {
    uint256 public nextTokenId;
    string public baseTokenURI;
    uint256 public publicMintPrice = 0.01 ether;

    // Ownable为初始化npx hardhat compile当时的账户地址
    constructor(string memory _baseTokenURI) ERC721("DigitalCollectible", "DCLT") Ownable(msg.sender) {
        baseTokenURI = _baseTokenURI;
    }

    // 仅owner可单个铸造
    function mint(address to) public onlyOwner {
        _safeMint(to, nextTokenId);
        nextTokenId++;
    }

    // 批量铸造
    function batchMint(address to, uint256 count) public onlyOwner {
        for (uint256 i = 0; i < count; i++) {
            _safeMint(to, nextTokenId);
            nextTokenId++;
        }
    }

    // 公开铸造，任何人可mint，需支付费用
    function publicMint() public payable {
        require(msg.value >= publicMintPrice, "Not enough ETH");
        _safeMint(msg.sender, nextTokenId);
        nextTokenId++;
    }

    // 可由owner设置公开铸造价格
    function setPublicMintPrice(uint256 price) public onlyOwner {
        publicMintPrice = price;
    }

    // 动态元数据
    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        require(_exists(tokenId), "Nonexistent token");
        return string(abi.encodePacked(baseTokenURI, Strings.toString(tokenId), ".json"));
    }

    function _baseURI() internal view override returns (string memory) {
        return baseTokenURI;
    }
}
