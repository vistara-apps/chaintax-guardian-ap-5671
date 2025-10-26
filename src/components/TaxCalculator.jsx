import React, { useState } from 'react';
import { Calculator, RotateCcw, TrendingUp, Info } from 'lucide-react';

const TaxCalculator = ({ walletData }) => {
  const [selectedMethod, setSelectedMethod] = useState('FIFO');
  const [scenarioMode, setScenarioMode] = useState(false);
  const [scenarioAmount, setScenarioAmount] = useState('');

  const methods = [
    {
      id: 'FIFO',
      name: 'First In, First Out',
      description: 'Sell oldest holdings first (most common)',
      liability: walletData?.totalTaxLiability || 0
    },
    {
      id: 'LIFO',
      name: 'Last In, First Out',
      description: 'Sell newest holdings first',
      liability: Math.round((walletData?.totalTaxLiability || 0) * 0.85)
    },
    {
      id: 'HIFO',
      name: 'Highest In, First Out',
      description: 'Sell highest cost basis first (minimize gains)',
      liability: Math.round((walletData?.totalTaxLiability || 0) * 0.72)
    }
  ];

  const currentMethod = methods.find(m => m.id === selectedMethod);
  const savings = methods[0].liability - currentMethod.liability;

  return (
    <div className="space-y-6">
      {/* Method Selector */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Tax Calculation Method</h2>
          <Calculator className="w-5 h-5 text-textMuted" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {methods.map((method) => (
            <button
              key={method.id}
              onClick={() => setSelectedMethod(method.id)}
              className={`p-4 rounded-lg border-2 transition-all duration-base text-left ${
                selectedMethod === method.id
                  ? 'border-primary bg-primary/10'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <div className="space-y-2">
                <div className="font-semibold">{method.name}</div>
                <div className="text-sm text-textMuted">{method.description}</div>
                <div className="text-xl font-bold text-primary">
                  ${method.liability.toLocaleString()}
                </div>
                {method.id !== 'FIFO' && (
                  <div className="text-sm text-success">
                    Save ${(methods[0].liability - method.liability).toLocaleString()}
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>

        {savings > 0 && (
          <div className="mt-4 p-4 bg-success/10 border border-success/20 rounded-lg">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-success" />
              <span className="font-semibold text-success">
                Potential savings: ${savings.toLocaleString()} with {selectedMethod}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Detailed Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Current Year Breakdown</h3>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span>Short-term Capital Gains</span>
              <span className="font-semibold">
                ${walletData?.shortTermGains?.toLocaleString() || '0'}
              </span>
            </div>
            
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span>Long-term Capital Gains</span>
              <span className="font-semibold text-success">
                ${walletData?.longTermGains?.toLocaleString() || '0'}
              </span>
            </div>
            
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span>Ordinary Income</span>
              <span className="font-semibold">
                ${walletData?.income?.toLocaleString() || '0'}
              </span>
            </div>
            
            <div className="flex justify-between items-center py-2 font-semibold text-lg">
              <span>Total Tax Liability</span>
              <span className="text-primary">
                ${currentMethod?.liability?.toLocaleString() || '0'}
              </span>
            </div>
          </div>
        </div>

        {/* Scenario Modeling */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">What-If Scenarios</h3>
            <button
              onClick={() => setScenarioMode(!scenarioMode)}
              className="btn-secondary text-sm"
            >
              {scenarioMode ? 'Exit' : 'Enable'} Scenarios
            </button>
          </div>

          {scenarioMode ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Simulate sale amount ($)
                </label>
                <input
                  type="number"
                  value={scenarioAmount}
                  onChange={(e) => setScenarioAmount(e.target.value)}
                  placeholder="Enter amount to sell"
                  className="w-full p-3 bg-surface border border-border rounded-md focus:border-primary outline-none"
                />
              </div>

              {scenarioAmount && (
                <div className="p-4 bg-surface rounded-lg">
                  <div className="text-sm text-textMuted mb-2">Impact on tax liability:</div>
                  <div className="text-xl font-bold text-warning">
                    +${Math.round(parseFloat(scenarioAmount) * 0.15).toLocaleString()}
                  </div>
                  <div className="text-sm text-textMuted">
                    Estimated additional tax (15% short-term rate)
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4 text-center text-textMuted">
              <Info className="w-12 h-12 mx-auto opacity-50" />
              <p>Enable scenarios to model the tax impact of potential trades</p>
            </div>
          )}
        </div>
      </div>

      {/* Quarterly Estimates */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Quarterly Estimated Payments</h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['Q1', 'Q2', 'Q3', 'Q4'].map((quarter, index) => {
            const quarterAmount = Math.round(currentMethod.liability / 4);
            const isPast = index < 3; // Q1-Q3 are past
            const isCurrent = index === 3; // Q4 is current
            
            return (
              <div
                key={quarter}
                className={`p-4 rounded-lg border ${
                  isPast 
                    ? 'border-success bg-success/10' 
                    : isCurrent 
                    ? 'border-warning bg-warning/10' 
                    : 'border-border'
                }`}
              >
                <div className="text-sm text-textMuted">{quarter} 2024</div>
                <div className="text-lg font-semibold">
                  ${quarterAmount.toLocaleString()}
                </div>
                <div className="text-xs">
                  {isPast && <span className="text-success">✓ Paid</span>}
                  {isCurrent && <span className="text-warning">Due Jan 15</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TaxCalculator;