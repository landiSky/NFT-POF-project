# 区块链数字藏品（NFT）与数字存证（POE）Demo

## 项目结构
- `contracts/`：Solidity智能合约（NFTCollection, ProofOfExistence）
- `scripts/`：Hardhat部署脚本
- `frontend/`：React + ethers.js 前端

## 快速开始

### 1. 安装依赖
在根目录下：
```
npm install
```
进入前端目录：
```
cd frontend
npm install
```

### 2. 编译与部署合约
在根目录下：
```
npx hardhat compile
npx hardhat run scripts/deploy.js --network hardhat
```

### 3. 启动前端
在 `frontend` 目录下：
```
npm start
```

### 4. 功能说明
- NFT数字藏品：铸造、展示、转让
- 数字存证：文件哈希存证、验证

### 5. 注意事项
- 部署后请将合约地址和ABI填入 `frontend/src/contracts.js`
- 需安装并连接MetaMask等以太坊钱包

---
本项目仅供学习和演示用途。
