import React from 'react';
import { Wallet, Zap, Shield, ChevronRight } from 'lucide-react';

const WalletScanner = ({ isScanning, onScan }) => {
  const chains = [
    { name: 'Ethereum', color: 'bg-blue-500', logo: '⟠' },
    { name: 'Base', color: 'bg-blue-600', logo: '🔵' },
    { name: 'Polygon', color: 'bg-purple-500', logo: '⬟' },
    { name: 'BNB Chain', color: 'bg-yellow-500', logo: '◆' },
    { name: 'Solana', color: 'bg-green-500', logo: '◎' }
  ];

  return (
    <div className="max-w-md mx-auto space-y-6">
      {!isScanning ? (
        <>
          <button
            onClick={onScan}
            className="w-full btn-primary text-lg py-4 flex items-center justify-center space-x-3 group"
          >
            <Wallet className="w-6 h-6" />
            <span>Scan My Wallets</span>
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <div className="text-center space-y-4">
            <div className="flex items-center justify-center space-x-2 text-sm text-textMuted">
              <Shield className="w-4 h-4" />
              <span>Read-only access • No private keys required</span>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-textMuted">Supported chains:</p>
              <div className="flex flex-wrap justify-center gap-2">
                {chains.map((chain) => (
                  <div
                    key={chain.name}
                    className="flex items-center space-x-1 px-2 py-1 bg-surface rounded-md text-xs"
                  >
                    <span className={`w-2 h-2 rounded-full ${chain.color}`}></span>
                    <span>{chain.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="text-center space-y-6">
          <div className="space-y-4">
            <div className="w-16 h-16 mx-auto">
              <Zap className="w-full h-full text-primary animate-pulse" />
            </div>
            <h3 className="text-xl font-semibold">Scanning Your Wallets</h3>
            <p className="text-textMuted">
              Analyzing transactions across multiple chains...
            </p>
          </div>

          <div className="space-y-3">
            {chains.map((chain, index) => (
              <div
                key={chain.name}
                className={`flex items-center justify-between p-3 rounded-md transition-all duration-500 ${
                  index < 3 ? 'bg-success/10 border border-success/20' : 'bg-surface'
                }`}
                style={{ animationDelay: `${index * 0.5}s` }}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${chain.color}`}></div>
                  <span className="text-sm">{chain.name}</span>
                </div>
                {index < 3 && (
                  <div className="text-success text-sm">✓ Complete</div>
                )}
                {index === 3 && (
                  <div className="text-primary text-sm">Scanning...</div>
                )}
                {index > 3 && (
                  <div className="text-textMuted text-sm">Pending</div>
                )}
              </div>
            ))}
          </div>

          <div className="text-xs text-textMuted">
            Found 247 transactions • Estimated completion: 15 seconds
          </div>
        </div>
      )}
    </div>
  );
};

export default WalletScanner;