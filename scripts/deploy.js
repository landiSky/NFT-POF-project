const hre = require("hardhat");

async function main() {
  // 部署NFT合约
  const NFTCollection = await hre.ethers.getContractFactory("NFTCollection");
  const nft = await NFTCollection.deploy(""); // 可自定义baseTokenURI
  await nft.deployed();
  console.log("NFTCollection deployed to:", nft.address);

  // 部署存证合约
  const ProofOfExistence = await hre.ethers.getContractFactory("ProofOfExistence");
  const poe = await ProofOfExistence.deploy();
  await poe.deployed();
  console.log("ProofOfExistence deployed to:", poe.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
