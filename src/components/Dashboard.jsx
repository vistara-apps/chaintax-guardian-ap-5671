import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Calendar,
  AlertTriangle,
  CheckCircle,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react';
import TaxChart from './TaxChart';
import ChainBadge from './ChainBadge';

const Dashboard = ({ walletData }) => {
  if (!walletData) return null;

  const taxEfficiencyScore = Math.round(((walletData.longTermGains || 0) / (walletData.totalTaxLiability || 1)) * 100);
  const quarterlyEstimate = Math.round(walletData.totalTaxLiability / 4);

  return (
    <div className="space-y-6">
      {/* Live Tax Ticker */}
      <div className="card bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Year-to-Date Tax Liability</h2>
          <div className="flex items-center space-x-2 text-sm text-textMuted">
            <Activity className="w-4 h-4" />
            <span>Live</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="text-3xl font-bold text-primary mb-2">
              ${walletData.totalTaxLiability.toLocaleString()}
            </div>
            <p className="text-textMuted">Total Liability</p>
          </div>
          
          <div>
            <div className="text-2xl font-semibold mb-2">
              ${quarterlyEstimate.toLocaleString()}
            </div>
            <p className="text-textMuted">Quarterly Estimate</p>
          </div>
          
          <div>
            <div className="flex items-center space-x-2">
              <div className="text-2xl font-semibold text-success">
                {taxEfficiencyScore}%
              </div>
              <CheckCircle className="w-5 h-5 text-success" />
            </div>
            <p className="text-textMuted">Tax Efficiency</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tax Breakdown Chart */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Tax Breakdown</h3>
            <PieChart className="w-5 h-5 text-textMuted" />
          </div>
          <TaxChart data={walletData} />
        </div>

        {/* Quick Stats */}
        <div className="space-y-4">
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Portfolio Overview</h3>
              <BarChart3 className="w-5 h-5 text-textMuted" />
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-textMuted">Total Transactions</span>
                <span className="font-semibold">{walletData.transactions}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-textMuted">Chains Tracked</span>
                <div className="flex space-x-1">
                  {walletData.chains.map(chain => (
                    <ChainBadge key={chain} chain={chain} />
                  ))}
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-textMuted">Last Updated</span>
                <span className="font-semibold">
                  {walletData.lastUpdated.toLocaleTimeString()}
                </span>
              </div>
            </div>
          </div>

          {/* Gain/Loss Breakdown */}
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Gain/Loss Breakdown</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 text-chart1" />
                  <span>Long-term Gains</span>
                </div>
                <span className="font-semibold text-chart1">
                  ${walletData.longTermGains.toLocaleString()}
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 text-chart2" />
                  <span>Short-term Gains</span>
                </div>
                <span className="font-semibold text-chart2">
                  ${walletData.shortTermGains.toLocaleString()}
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <DollarSign className="w-4 h-4 text-chart3" />
                  <span>Income</span>
                </div>
                <span className="font-semibold text-chart3">
                  ${walletData.income.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Harvest Opportunities Alert */}
      {walletData.harvestOpportunities && walletData.harvestOpportunities.length > 0 && (
        <div className="card bg-warning/10 border-warning/20">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-6 h-6 text-warning flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h3 className="font-semibold text-warning mb-2">
                Tax Loss Harvesting Opportunities
              </h3>
              <p className="text-textMuted mb-4">
                {walletData.harvestOpportunities.length} positions available for harvest.
                Potential tax savings: ${walletData.harvestOpportunities.reduce((sum, opp) => sum + opp.potential, 0).toLocaleString()}
              </p>
              <button className="btn-primary bg-warning hover:bg-warning/80 text-bg">
                Review Opportunities
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quarter Progress */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Quarter Progress</h3>
          <Calendar className="w-5 h-5 text-textMuted" />
        </div>
        
        <div className="space-y-4">
          <div className="flex justify-between text-sm">
            <span>Q4 2024</span>
            <span>78% complete</span>
          </div>
          <div className="w-full bg-surface rounded-full h-2">
            <div className="bg-primary h-2 rounded-full" style={{ width: '78%' }}></div>
          </div>
          <p className="text-sm text-textMuted">
            45 days until year-end. Consider harvesting losses before December 31st.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;