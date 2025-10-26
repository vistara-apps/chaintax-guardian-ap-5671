import React, { useState } from 'react';
import { TrendingDown, AlertTriangle, Zap, CheckCircle, DollarSign } from 'lucide-react';

const HarvestAlerts = ({ opportunities = [], onExecuteHarvest }) => {
  const [executingHarvest, setExecutingHarvest] = useState(null);
  const [executedHarvests, setExecutedHarvests] = useState(new Set());

  const handleExecuteHarvest = async (opportunity) => {
    setExecutingHarvest(opportunity.token);
    
    try {
      await onExecuteHarvest();
      setExecutedHarvests(prev => new Set([...prev, opportunity.token]));
    } catch (error) {
      console.error('Harvest execution failed:', error);
    } finally {
      setExecutingHarvest(null);
    }
  };

  const totalPotentialSavings = opportunities.reduce((sum, opp) => sum + opp.potential, 0);

  return (
    <div className="space-y-6">
      {/* Summary Card */}
      <div className="card bg-gradient-to-r from-warning/10 to-accent/10 border-warning/20">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-semibold mb-2">Tax Loss Harvesting</h2>
            <p className="text-textMuted mb-4">
              Opportunities to offset gains with strategic loss realization
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <div className="text-2xl font-bold text-warning">
                  {opportunities.length}
                </div>
                <div className="text-sm text-textMuted">Active Opportunities</div>
              </div>
              
              <div>
                <div className="text-2xl font-bold text-success">
                  ${totalPotentialSavings.toLocaleString()}
                </div>
                <div className="text-sm text-textMuted">Potential Savings</div>
              </div>
              
              <div>
                <div className="text-2xl font-bold text-primary">
                  {executedHarvests.size}
                </div>
                <div className="text-sm text-textMuted">Executed Today</div>
              </div>
            </div>
          </div>
          
          <TrendingDown className="w-8 h-8 text-warning" />
        </div>
      </div>

      {/* Harvest Opportunities */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Available Opportunities</h3>
        
        {opportunities.length === 0 ? (
          <div className="card text-center py-8">
            <CheckCircle className="w-12 h-12 text-success mx-auto mb-4" />
            <h4 className="font-semibold mb-2">No harvest opportunities</h4>
            <p className="text-textMuted">
              Your portfolio is optimized. We'll alert you when new opportunities arise.
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {opportunities.map((opportunity) => {
              const isExecuted = executedHarvests.has(opportunity.token);
              const isExecuting = executingHarvest === opportunity.token;
              
              return (
                <div
                  key={opportunity.token}
                  className={`card transition-all duration-base ${
                    isExecuted 
                      ? 'bg-success/10 border-success/20' 
                      : 'hover:shadow-cardHover'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                        isExecuted 
                          ? 'bg-success/20 text-success' 
                          : 'bg-warning/20 text-warning'
                      }`}>
                        {opportunity.token.slice(0, 2)}
                      </div>
                      
                      <div>
                        <div className="font-semibold">{opportunity.token}</div>
                        <div className="text-sm text-textMuted">
                          Current loss: <span className="text-error">${Math.abs(opportunity.loss).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-lg font-bold text-success">
                        ${opportunity.potential.toLocaleString()}
                      </div>
                      <div className="text-sm text-textMuted">Tax Savings</div>
                    </div>
                    
                    <div>
                      {isExecuted ? (
                        <div className="flex items-center space-x-2 text-success">
                          <CheckCircle className="w-5 h-5" />
                          <span className="text-sm font-medium">Executed</span>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleExecuteHarvest(opportunity)}
                          disabled={isExecuting}
                          className="btn-primary bg-warning hover:bg-warning/80 text-bg disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                        >
                          {isExecuting ? (
                            <>
                              <div className="w-4 h-4 border-2 border-bg border-t-transparent rounded-full animate-spin"></div>
                              <span>Executing...</span>
                            </>
                          ) : (
                            <>
                              <Zap className="w-4 h-4" />
                              <span>Harvest</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Educational Section */}
      <div className="card">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="w-6 h-6 text-warning flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold mb-2">Important Considerations</h4>
            <div className="space-y-2 text-sm text-textMuted">
              <p>
                • <strong>Wash Sale Rule:</strong> You cannot buy back the same asset within 30 days
              </p>
              <p>
                • <strong>Tax Year Deadline:</strong> Harvests must be executed by December 31st
              </p>
              <p>
                • <strong>Risk Warning:</strong> Market conditions may change during execution
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button className="card hover:shadow-cardHover transition-all duration-base text-left p-4">
          <div className="flex items-center space-x-3 mb-2">
            <DollarSign className="w-5 h-5 text-primary" />
            <span className="font-semibold">Set Harvest Alerts</span>
          </div>
          <p className="text-sm text-textMuted">
            Get notified when losses exceed your threshold
          </p>
        </button>
        
        <button className="card hover:shadow-cardHover transition-all duration-base text-left p-4">
          <div className="flex items-center space-x-3 mb-2">
            <AlertTriangle className="w-5 h-5 text-warning" />
            <span className="font-semibold">Wash Sale Monitor</span>
          </div>
          <p className="text-sm text-textMuted">
            Track 30-day periods to avoid violations
          </p>
        </button>
      </div>
    </div>
  );
};

export default HarvestAlerts;