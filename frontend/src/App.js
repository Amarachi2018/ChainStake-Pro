import React, { useState, useEffect } from 'react';

function App() {
  const [selectedChain, setSelectedChain] = useState('solana');
  const [stakeAmount, setStakeAmount] = useState('');
  const [connected, setConnected] = useState(false);
  const [chainData, setChainData] = useState({});
  const [loading, setLoading] = useState(false);

  const chains = {
    solana: { name: 'Solana', symbol: 'SOL', color: '#14F195', apy: 6.8 },
    ethereum: { name: 'Ethereum', symbol: 'ETH', color: '#627EEA', apy: 4.2 },
    polygon: { name: 'Polygon', symbol: 'MATIC', color: '#8247E5', apy: 8.5 }
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(`http://localhost:5000/api/nansen/${selectedChain}/overview`);
        const data = await response.json();
        setChainData(data);
      } catch (error) {
        console.error('Error:', error);
      }
      setLoading(false);
    };
    fetchData();
  }, [selectedChain]);

  const currentChain = chains[selectedChain];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
      color: 'white',
      fontFamily: 'Arial, sans-serif',
      padding: '20px'
    }}>
      <header style={{
        textAlign: 'center',
        marginBottom: '20px',
        padding: '30px',
        background: 'rgba(255,255,255,0.1)',
        borderRadius: '20px'
      }}>
        <h1 style={{
          fontSize: '3rem',
          margin: '0 0 10px 0',
          background: 'linear-gradient(45deg, #4facfe, #00f2fe)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          ChainStake Pro
        </h1>
        <p style={{ fontSize: '1.1rem', opacity: 0.8 }}>
          Multi-chain staking platform with real-time analytics
        </p>
        <p style={{ fontSize: '0.85rem', opacity: 0.6 }}>
          Independent third-party platform
        </p>
      </header>

      <div style={{
        background: 'rgba(255, 193, 7, 0.15)',
        border: '2px solid rgba(255, 193, 7, 0.5)',
        borderRadius: '12px',
        padding: '20px',
        marginBottom: '30px',
        textAlign: 'center'
      }}>
        <strong style={{ display: 'block', marginBottom: '10px', fontSize: '1.1rem', color: '#ffc107' }}>
          WARNING - IMPORTANT DISCLAIMER
        </strong>
        <p style={{ margin: '10px 0' }}>
          This is an independent third-party platform and is NOT an official Nansen service.
        </p>
        <p style={{ margin: '10px 0' }}>
          For official Nansen staking, visit <a href="https://app.nansen.ai/stake" target="_blank" rel="noopener noreferrer" style={{ color: '#4facfe', fontWeight: 'bold' }}>app.nansen.ai/stake</a>
        </p>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h2>Select Blockchain</h2>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {Object.entries(chains).map(([key, chain]) => (
            <button
              key={key}
              onClick={() => setSelectedChain(key)}
              style={{
                padding: '15px 30px',
                border: 'none',
                borderRadius: '12px',
                background: selectedChain === key ? `linear-gradient(45deg, ${chain.color}, rgba(255,255,255,0.3))` : 'rgba(255,255,255,0.1)',
                color: 'white',
                cursor: 'pointer',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                transform: selectedChain === key ? 'scale(1.1)' : 'scale(1)',
                transition: 'all 0.3s'
              }}
            >
              <div>{chain.name}</div>
              <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>APY: {chain.apy}%</div>
            </button>
          ))}
        </div>
      </div>

      <div style={{
        maxWidth: '600px',
        margin: '0 auto 30px',
        background: 'rgba(255,255,255,0.1)',
        borderRadius: '20px',
        padding: '30px',
        textAlign: 'center'
      }}>
        <h3 style={{ color: currentChain.color, fontSize: '1.5rem' }}>
          {currentChain.name} Price
        </h3>
        {loading ? (
          <div>Loading...</div>
        ) : (
          <div>
            <div style={{ fontSize: '3rem', fontWeight: 'bold', margin: '20px 0' }}>
              ${chainData.price ? chainData.price.toFixed(2) : '0.00'}
            </div>
            <div style={{ color: '#4ade80', fontSize: '1.2rem' }}>
              +{chainData.change24h ? chainData.change24h.toFixed(2) : '0'}% (24h)
            </div>
          </div>
        )}
      </div>

      <div style={{
        maxWidth: '600px',
        margin: '0 auto',
        background: 'rgba(255,255,255,0.1)',
        borderRadius: '20px',
        padding: '30px'
      }}>
        <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>
          Stake {currentChain.symbol}
        </h3>

        <button
          onClick={() => setConnected(!connected)}
          style={{
            width: '100%',
            padding: '15px',
            marginBottom: '20px',
            border: 'none',
            borderRadius: '12px',
            background: connected ? 'linear-gradient(45deg, #ef4444, #dc2626)' : 'linear-gradient(45deg, #3b82f6, #1d4ed8)',
            color: 'white',
            fontSize: '1.1rem',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          {connected ? 'Disconnect Wallet' : 'Connect Wallet'}
        </button>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
            Amount to Stake:
          </label>
          <input
            type="number"
            value={stakeAmount}
            onChange={(e) => setStakeAmount(e.target.value)}
            placeholder={`0.00 ${currentChain.symbol}`}
            style={{
              width: '100%',
              padding: '15px',
              border: '2px solid rgba(255,255,255,0.2)',
              borderRadius: '10px',
              background: 'rgba(0,0,0,0.3)',
              color: 'white',
              fontSize: '1.1rem'
            }}
          />
        </div>

        {stakeAmount && (
          <div style={{
            background: 'rgba(0,0,0,0.4)',
            padding: '15px',
            borderRadius: '10px',
            marginBottom: '20px'
          }}>
            <div style={{ marginBottom: '8px' }}>
              Annual Rewards: <span style={{ color: '#4ade80', fontWeight: 'bold' }}>
                {(parseFloat(stakeAmount) * currentChain.apy / 100).toFixed(4)} {currentChain.symbol}
              </span>
            </div>
            <div>
              Monthly Rewards: <span style={{ color: '#60a5fa', fontWeight: 'bold' }}>
                {(parseFloat(stakeAmount) * currentChain.apy / 100 / 12).toFixed(6)} {currentChain.symbol}
              </span>
            </div>
          </div>
        )}

        <button
          onClick={() => {
            if (connected && stakeAmount) {
              alert(`Staked ${stakeAmount} ${currentChain.symbol}`);
              setStakeAmount('');
            }
          }}
          disabled={!connected || !stakeAmount}
          style={{
            width: '100%',
            padding: '15px',
            border: 'none',
            borderRadius: '12px',
            background: (!connected || !stakeAmount) ? 'rgba(107, 114, 128, 0.5)' : `linear-gradient(45deg, ${currentChain.color}, rgba(255,255,255,0.3))`,
            color: 'white',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            cursor: (!connected || !stakeAmount) ? 'not-allowed' : 'pointer',
            opacity: (!connected || !stakeAmount) ? 0.5 : 1
          }}
        >
          Stake {currentChain.symbol}
        </button>
      </div>

      <footer style={{
        textAlign: 'center',
        marginTop: '50px',
        padding: '30px',
        borderTop: '2px solid rgba(255,255,255,0.1)',
        background: 'rgba(255,255,255,0.05)',
        borderRadius: '15px'
      }}>
        <div style={{
          padding: '20px',
          background: 'rgba(79, 172, 254, 0.1)',
          borderRadius: '10px',
          marginBottom: '20px',
          border: '1px solid rgba(79, 172, 254, 0.3)'
        }}>
          <p style={{ margin: '0 0 10px 0' }}>Analytics Powered by</p>
          <a href="https://www.nansen.ai" target="_blank" rel="noopener noreferrer" style={{
            color: '#4facfe',
            textDecoration: 'none',
            fontSize: '1.5rem',
            fontWeight: 'bold'
          }}>
            Nansen API
          </a>
        </div>
        <p style={{ fontSize: '0.85rem', opacity: 0.6 }}>
          Independent project. Not official Nansen. Visit <a href="https://app.nansen.ai" target="_blank" rel="noopener noreferrer" style={{ color: '#4facfe' }}>app.nansen.ai</a>
        </p>
      </footer>
    </div>
  );
}

export default App;
