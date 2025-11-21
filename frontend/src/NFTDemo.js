import React, { useState } from 'react';
import { ethers } from 'ethers';
import { NFT_ABI, NFT_ADDRESS } from './contracts';

function NFTDemo({ provider, signer }) {
  const [minting, setMinting] = useState(false);
  const [message, setMessage] = useState("");
  const [batchCount, setBatchCount] = useState(1);
  const [mintPrice, setMintPrice] = useState("");
  const [tokenId, setTokenId] = useState("");
  const [tokenUri, setTokenUri] = useState("");

  // owner单个铸造
  const mintNFT = async () => {
    if (!signer) return setMessage("请连接钱包");
    setMinting(true);
    try {
      const contract = new ethers.Contract(NFT_ADDRESS, NFT_ABI, signer);
      const tx = await contract.mint(await signer.getAddress());
      console.log('tx', tx);
      await tx.wait();
      setMessage("NFT铸造成功");
    } catch (e) {
      setMessage("铸造失败: " + e.message);
    }
    setMinting(false);
  };

  // 批量铸造
  const batchMint = async () => {
    if (!signer) return setMessage("请连接钱包");
    setMinting(true);
    try {
      const contract = new ethers.Contract(NFT_ADDRESS, NFT_ABI, signer);
      const tx = await contract.batchMint(await signer.getAddress(), Number(batchCount));
      await tx.wait();
      setMessage(`批量铸造${batchCount}个NFT成功`);
    } catch (e) {
      setMessage("批量铸造失败: " + e.message);
    }
    setMinting(false);
  };

  // 公开铸造
  const publicMint = async () => {
    if (!signer) return setMessage("请连接钱包");
    setMinting(true);
    try {
      const contract = new ethers.Contract(NFT_ADDRESS, NFT_ABI, signer);
      // 获取公开铸造价格
      const price = await contract.publicMintPrice();
      const tx = await contract.publicMint({ value: price });
      await tx.wait();
      setMessage("公开铸造NFT成功");
    } catch (e) {
      setMessage("公开铸造失败: " + e.message);
    }
    setMinting(false);
  };

  // 设置公开铸造价格（仅owner）
  const updateMintPrice = async () => {
    if (!signer) return setMessage("请连接钱包");
    try {
      const contract = new ethers.Contract(NFT_ADDRESS, NFT_ABI, signer);
      const tx = await contract.setPublicMintPrice(ethers.utils.parseEther(mintPrice));
      await tx.wait();
      setMessage("公开铸造价格已更新");
    } catch (e) {
      setMessage("设置价格失败: " + e.message);
    }
  };

  // 查询余额
  const showBalance = async () => {
    if (!provider || !signer) return setMessage("请连接钱包");
    try {
      const contract = new ethers.Contract(NFT_ADDRESS, NFT_ABI, provider);
      const address = await signer.getAddress();
      const balance = await contract.balanceOf(address);
      setMessage("NFT数量: " + balance.toString());
    } catch (e) {
      setMessage("获取余额失败: " + e.message);
    }
  };

  // 查询tokenURI
  const queryTokenUri = async () => {
    if (!provider) return setTokenUri("");
    try {
      const contract = new ethers.Contract(NFT_ADDRESS, NFT_ABI, provider);
      const uri = await contract.tokenURI(Number(tokenId));
      setTokenUri(uri);
    } catch (e) {
      setTokenUri("查询失败: " + e.message);
    }
  };

  return (
    <div>
      <h2>NFT数字藏品演示</h2>
      <button onClick={mintNFT} disabled={minting}>铸造NFT（仅owner）</button>
      <div style={{margin: '8px 0'}}>
        <input type="number" min="1" value={batchCount} onChange={e => setBatchCount(e.target.value)} style={{width: 60}} />
        <button onClick={batchMint} disabled={minting}>批量铸造（仅owner）</button>
      </div>
      <button onClick={publicMint} disabled={minting}>公开铸造NFT</button>
      <div style={{margin: '8px 0'}}>
        <input type="text" placeholder="ETH价格" value={mintPrice} onChange={e => setMintPrice(e.target.value)} style={{width: 100}} />
        <button onClick={updateMintPrice}>设置公开铸造价格（仅owner）</button>
      </div>
      <button onClick={showBalance}>获取NFT余额</button>
      <div style={{margin: '8px 0'}}>
        <input type="number" placeholder="tokenId" value={tokenId} onChange={e => setTokenId(e.target.value)} style={{width: 80}} />
        <button onClick={queryTokenUri}>查询tokenURI</button>
        <div>{tokenUri}</div>
      </div>
      <div>{message}</div>
    </div>
  );
}

export default NFTDemo;
