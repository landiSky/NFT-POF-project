
import React, { useEffect, useState } from 'react';
import NFTDemo from './NFTDemo';
import POEDemo from './POEDemo';
import { ethers } from 'ethers';

function App() {
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);

  useEffect(() => {
    async function initProvider() {
      if (window.ethereum) {
        const ethProvider = new ethers.providers.Web3Provider(window.ethereum);
        setProvider(ethProvider);
        await ethProvider.send('eth_requestAccounts', []);
        const signer = ethProvider.getSigner();
        try {
          const address = await signer.getAddress();
          console.log('连接钱包地址:', address);
          setSigner(signer);
        } catch (e) {
          console.warn('未连接钱包账户');
        }
      }
    }
    initProvider();
  }, []);

  return (
    <div>
      <h1>区块链数字藏品与数字存证 Demo</h1>
      <NFTDemo provider={provider} signer={signer} />
      <POEDemo provider={provider} signer={signer} />
    </div>
  );
}

export default App;
