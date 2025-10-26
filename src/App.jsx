import React, { useState, useEffect } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { 
  Shield, 
  Wallet, 
  TrendingDown, 
  Download, 
  Settings, 
  Bell,
  ChevronRight,
  Zap,
  AlertTriangle,
  CheckCircle,
  DollarSign,
  BarChart3,
  Calendar,
  Target,
  BookOpen
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import WalletScanner from './components/WalletScanner';
import TaxCalculator from './components/TaxCalculator';
import HarvestAlerts from './components/HarvestAlerts';
import ReportGenerator from './components/ReportGenerator';
import { usePaymentContext } from './hooks/usePaymentContext';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [walletData, setWalletData] = useState(null);
  const [notifications, setNotifications] = useState([]);

  const { createSession } = usePaymentContext();

  // Simulate initial data load
  useEffect(() => {
    // Add some demo notifications
    setNotifications([
      {
        id: 1,
        type: 'harvest',
        message: '💰 Tax savings alert: Harvesting ETH could offset $1,247 in gains',
        timestamp: Date.now() - 3600000, // 1 hour ago
        urgent: true
      },
      {
        id: 2,
        type: 'quarterly',
        message: '📊 Q4 tax estimate: $5,432 due. Need to harvest losses?',
        timestamp: Date.now() - 86400000, // 1 day ago
        urgent: false
      }
    ]);
  }, []);

  const handleScanWallet = async () => {
    setIsScanning(true);
    
    // Simulate wallet scanning
    setTimeout(() => {
      const demoData = {
        totalTaxLiability: 8247,
        shortTermGains: 3452,
        longTermGains: 2341,
        income: 2454,
        chains: ['ethereum', 'base', 'polygon', 'bnb'],
        transactions: 247,
        lastUpdated: new Date(),
        harvestOpportunities: [
          { token: 'UNI', loss: -523, potential: 157 },
          { token: 'AAVE', loss: -891, potential: 267 },
          { token: 'COMP', loss: -234, potential: 70 }
        ]
      };
      
      setWalletData(demoData);
      setIsScanning(false);
      setScanComplete(true);
      setActiveTab('dashboard');
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-bg grid-pattern">
      {/* Header */}
      <header className="border-b border-border bg-surface/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Shield className="w-8 h-8 text-primary" />
                <div>
                  <h1 className="font-bold text-lg">ChainTax Guardian</h1>
                  <p className="text-xs text-textMuted">AI-Powered Tax Tracker</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <div className="relative">
                <button className="p-2 hover:bg-surfaceHover rounded-md transition-colors">
                  <Bell className="w-5 h-5" />
                  {notifications.some(n => n.urgent) && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-error rounded-full"></div>
                  )}
                </button>
              </div>
              
              {/* Connect Wallet Button */}
              <ConnectButton />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {!scanComplete ? (
          /* Welcome State */
          <div className="text-center py-12 space-y-8 animate-slide-in">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold tracking-tight">
                Know your crypto tax bill in 
                <span className="text-primary"> 30 seconds</span>
              </h2>
              <p className="text-xl text-textMuted max-w-2xl mx-auto">
                AI-powered multi-chain scanner that turns crypto chaos into IRS-ready clarity.
                Track taxes across Ethereum, Base, Solana, and more.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="card text-center">
                <Wallet className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Multi-Chain Scanner</h3>
                <p className="text-sm text-textMuted">
                  Automatically import transactions from all major chains
                </p>
              </div>
              
              <div className="card text-center">
                <Zap className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="font-semibold mb-2">AI Tax Intelligence</h3>
                <p className="text-sm text-textMuted">
                  Smart categorization of DeFi transactions for IRS compliance
                </p>
              </div>
              
              <div className="card text-center">
                <TrendingDown className="w-12 h-12 text-chart3 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Loss Harvesting</h3>
                <p className="text-sm text-textMuted">
                  Real-time alerts for tax-saving opportunities
                </p>
              </div>
            </div>

            <WalletScanner 
              isScanning={isScanning}
              onScan={handleScanWallet}
            />
          </div>
        ) : (
          /* Main App Interface */
          <div className="space-y-6">
            {/* Tab Navigation */}
            <nav className="flex space-x-1 bg-surface rounded-lg p-1">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
                { id: 'calculator', label: 'Calculator', icon: DollarSign },
                { id: 'harvest', label: 'Harvest', icon: TrendingDown },
                { id: 'reports', label: 'Reports', icon: Download }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-base ${
                    activeTab === tab.id
                      ? 'bg-primary text-white shadow-button'
                      : 'text-textMuted hover:text-text hover:bg-surfaceHover'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>

            {/* Tab Content */}
            <div className="animate-slide-in">
              {activeTab === 'dashboard' && (
                <Dashboard walletData={walletData} />
              )}
              {activeTab === 'calculator' && (
                <TaxCalculator walletData={walletData} />
              )}
              {activeTab === 'harvest' && (
                <HarvestAlerts 
                  opportunities={walletData?.harvestOpportunities || []}
                  onExecuteHarvest={createSession}
                />
              )}
              {activeTab === 'reports' && (
                <ReportGenerator 
                  walletData={walletData}
                  onGenerateReport={createSession}
                />
              )}
            </div>
          </div>
        )}
      </main>

      {/* Floating Action Button for Mobile */}
      {scanComplete && (
        <div className="fixed bottom-6 right-6 md:hidden">
          <button 
            onClick={() => setActiveTab('harvest')}
            className="bg-primary hover:bg-primaryHover text-white p-4 rounded-full shadow-glow transition-all duration-base"
          >
            <TrendingDown className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
}

export default App;