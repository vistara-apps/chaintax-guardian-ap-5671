import React from 'react';

const ChainBadge = ({ chain, size = 'sm' }) => {
  const chainConfig = {
    ethereum: {
      name: 'ETH',
      color: 'bg-blue-500',
      symbol: '⟠'
    },
    base: {
      name: 'Base',
      color: 'bg-blue-600',
      symbol: '🔵'
    },
    polygon: {
      name: 'MATIC',
      color: 'bg-purple-500',
      symbol: '⬟'
    },
    bnb: {
      name: 'BNB',
      color: 'bg-yellow-500',
      symbol: '◆'
    },
    solana: {
      name: 'SOL',
      color: 'bg-green-500',
      symbol: '◎'
    }
  };

  const config = chainConfig[chain] || chainConfig.ethereum;
  
  const sizeClasses = {
    xs: 'w-4 h-4 text-xs',
    sm: 'w-6 h-6 text-sm',
    md: 'w-8 h-8 text-base',
    lg: 'w-10 h-10 text-lg'
  };

  return (
    <div 
      className={`${config.color} ${sizeClasses[size]} rounded-full flex items-center justify-center text-white font-bold`}
      title={config.name}
    >
      {config.symbol}
    </div>
  );
};

export default ChainBadge;