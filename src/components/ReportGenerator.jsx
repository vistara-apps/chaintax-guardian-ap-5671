import React, { useState } from 'react';
import { Download, FileText, Table, Calendar, DollarSign, CheckCircle } from 'lucide-react';

const ReportGenerator = ({ walletData, onGenerateReport }) => {
  const [generatingReport, setGeneratingReport] = useState(false);
  const [reportGenerated, setReportGenerated] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState('PDF');
  const [selectedYear, setSelectedYear] = useState('2024');

  const handleGenerateReport = async () => {
    setGeneratingReport(true);
    
    try {
      await onGenerateReport();
      setTimeout(() => {
        setGeneratingReport(false);
        setReportGenerated(true);
      }, 2000);
    } catch (error) {
      console.error('Report generation failed:', error);
      setGeneratingReport(false);
    }
  };

  const reportFormats = [
    {
      id: 'PDF',
      name: 'Professional PDF',
      description: 'IRS-ready report with cover page and methodology',
      icon: FileText,
      recommended: true
    },
    {
      id: 'CSV',
      name: 'Detailed CSV',
      description: 'Raw transaction data for accountants',
      icon: Table
    }
  ];

  return (
    <div className="space-y-6">
      {/* Report Configuration */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-6">Generate Tax Report</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Format Selection */}
          <div>
            <h3 className="font-semibold mb-4">Report Format</h3>
            <div className="space-y-3">
              {reportFormats.map((format) => (
                <button
                  key={format.id}
                  onClick={() => setSelectedFormat(format.id)}
                  className={`w-full p-4 rounded-lg border-2 transition-all duration-base text-left ${
                    selectedFormat === format.id
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <format.icon className="w-5 h-5 text-primary mt-1" />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold">{format.name}</span>
                        {format.recommended && (
                          <span className="px-2 py-1 bg-primary text-white text-xs rounded-full">
                            Recommended
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-textMuted mt-1">
                        {format.description}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Tax Year Selection */}
          <div>
            <h3 className="font-semibold mb-4">Tax Year</h3>
            <div className="space-y-3">
              {['2024', '2023'].map((year) => (
                <button
                  key={year}
                  onClick={() => setSelectedYear(year)}
                  className={`w-full p-4 rounded-lg border-2 transition-all duration-base text-left ${
                    selectedYear === year
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-5 h-5 text-primary" />
                    <div>
                      <div className="font-semibold">{year}</div>
                      <div className="text-sm text-textMuted">
                        {year === '2024' ? 'Current year (in progress)' : 'Complete tax year'}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Report Preview */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Report Preview</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <div className="text-sm text-textMuted">Total Tax Liability</div>
            <div className="text-2xl font-bold text-primary">
              ${walletData?.totalTaxLiability?.toLocaleString() || '0'}
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="text-sm text-textMuted">Transactions Included</div>
            <div className="text-2xl font-bold">
              {walletData?.transactions || 0}
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="text-sm text-textMuted">Chains Covered</div>
            <div className="text-2xl font-bold">
              {walletData?.chains?.length || 0}
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-surface rounded-lg">
          <h4 className="font-semibold mb-3">Report Will Include:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
            {[
              'Cover page with wallet addresses',
              'Executive summary',
              'Transaction breakdown by type',
              'Gain/loss calculations',
              'Schedule D preparation data',
              'Form 8949 worksheets',
              'Methodology documentation',
              'Audit trail'
            ].map((item) => (
              <div key={item} className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-success" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing & Generation */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold">Generate Report</h3>
            <p className="text-textMuted">One-time payment for complete tax documentation</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-primary">$1</div>
            <div className="text-sm text-textMuted">via Base Wallet</div>
          </div>
        </div>

        {!reportGenerated ? (
          <button
            onClick={handleGenerateReport}
            disabled={generatingReport}
            className="w-full btn-primary text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
          >
            {generatingReport ? (
              <>
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Generating Report...</span>
              </>
            ) : (
              <>
                <Download className="w-6 h-6" />
                <span>Generate {selectedFormat} Report for {selectedYear}</span>
              </>
            )}
          </button>
        ) : (
          <div className="space-y-4">
            <div className="p-4 bg-success/10 border border-success/20 rounded-lg">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-6 h-6 text-success" />
                <div>
                  <div className="font-semibold text-success">Report Generated Successfully!</div>
                  <div className="text-sm text-textMuted">
                    Your {selectedFormat} report for {selectedYear} is ready to download.
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button className="btn-primary flex items-center justify-center space-x-2">
                <Download className="w-5 h-5" />
                <span>Download PDF</span>
              </button>
              
              <button className="btn-secondary flex items-center justify-center space-x-2">
                <Download className="w-5 h-5" />
                <span>Download CSV</span>
              </button>
            </div>

            <div className="text-center">
              <button className="text-primary hover:underline text-sm">
                Share your tax efficiency score on Farcaster
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Subscription Upsell */}
      <div className="card bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
        <div className="flex items-start space-x-3">
          <DollarSign className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold mb-2">Need unlimited reports?</h4>
            <p className="text-textMuted mb-4">
              Subscribe for $10/month to get unlimited report generation, real-time tax tracking, 
              and automated harvest alerts throughout tax season.
            </p>
            <button className="btn-primary">
              Upgrade to Pro
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportGenerator;