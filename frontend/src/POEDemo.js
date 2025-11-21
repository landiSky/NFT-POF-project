import React, { useState } from 'react';
import { ethers } from 'ethers';
import { POE_ABI, POE_ADDRESS } from './contracts';

function POEDemo({ provider, signer }) {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleFile = (e) => setFile(e.target.files[0]);

  const submitProof = async () => {
    if (!file || !signer) return setMessage("请连接钱包并选择文件");
    // file.arrayBuffer() 读取文件内容为 ArrayBuffer（二进制）
    const arrayBuffer = await file.arrayBuffer();
    //  计算文件哈希，作为唯一标识上传到区块链。
    const hash = ethers.utils.keccak256(new Uint8Array(arrayBuffer));
    try {
      const contract = new ethers.Contract(POE_ADDRESS, POE_ABI, signer);
      const tx = await contract.submitProof(hash);
      await tx.wait();
      setMessage("存证成功: " + hash);
    } catch (e) {
      setMessage("存证失败: " + e.message);
    }
  };

  return (
    <div>
      <h2>数字存证演示</h2>
      <input type="file" onChange={handleFile} />
      <button onClick={submitProof}>上传存证</button>
      <div>{message}</div>
    </div>
  );
}

export default POEDemo;
