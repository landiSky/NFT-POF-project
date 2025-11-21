
import React, { useState, useEffect } from 'react';
import NFTDemo from './NFTDemo';
import POEDemo from './POEDemo';
import { ethers } from 'ethers';

function App() {
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [address, setAddress] = useState("");

  console.log('provider', provider)
   // 监听钱包账户切换
  useEffect(() => {
    if (window.ethereum) {
      console.log('useEffect')
      window.ethereum.on('accountsChanged', (accounts) => {
        console.log('useEffect', accounts[0])
        if (accounts.length > 0) {
          setAddress(accounts[0]);
          if (provider) {
            setSigner(provider.getSigner());
          }
        } else {
          setAddress("");
          setSigner(null);
        }
      });
    }
    // 清理事件监听
    return () => {
      if (window.ethereum && window.ethereum.removeListener) {
        window.ethereum.removeListener('accountsChanged', () => {});
      }
    };
  }, [provider]);

  const connectWallet = async () => {
    if (window.ethereum) {
      const ethProvider = new ethers.providers.Web3Provider(window.ethereum);
      setProvider(ethProvider);
       // 这行会触发 MetaMask 弹窗
      await ethProvider.send('eth_requestAccounts', []);
      const signer = ethProvider.getSigner();
      try {
        const addr = await signer.getAddress();
        setSigner(signer);
        setAddress(addr);
        console.log('连接钱包地址:', addr);
      } catch (e) {
        setAddress("");
        console.warn('未连接钱包账户');
      }
    } else {
        alert('请先安装MetaMask等以太坊钱包插件');
      }
   }
  

  return (
    <div>
      <h1>区块链数字藏品与数字存证 Demo</h1>
      <button onClick={connectWallet} style={{marginBottom: 16}}>
        {address ? `已连接: ${address}` : '连接钱包'}
      </button>
      <NFTDemo provider={provider} signer={signer} />
      <POEDemo provider={provider} signer={signer} />
    </div>
  );
}

export default App;
