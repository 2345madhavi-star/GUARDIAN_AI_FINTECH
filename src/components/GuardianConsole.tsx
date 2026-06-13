/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Transaction, AnalysisResult, AuditRecord, RiskLevel, Recommendation } from '../types';
import { analyzeTransactionLogic, BASE_ML_MODELS } from '../utils/mockData';
import Xaidecoder from './Xaidecoder';
import ModelRanker from './ModelRanker';
import { 
  ShieldCheck, AlertTriangle, ShieldAlert, Cpu, 
  Sparkles, FileText, CheckCircle2, RotateCw, 
  TrendingUp, Download, CheckSquare 
} from 'lucide-react';

interface GuardianConsoleProps {
  transaction: Transaction | null;
  onAuditLogged: (record: AuditRecord) => void;
}

export default function GuardianConsole({ transaction, onAuditLogged }: GuardianConsoleProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState<string[]>([]);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  // Trigger analysis when user clicks button
  const handleAnalyze = () => {
    if (!transaction) return;
    
    setIsAnalyzing(true);
    setAnalysisProgress([]);
    setAnalysisResult(null);

    // Simulated simultaneous multi-model pipeline trigger log sequence
    const logs = [
      'Extracting behavioral transaction parameters...',
      'Mapping hardware geolocation coordinates relative to weekly historical mean...',
      'Running Random Forest Ensemble Classifier (200 Bagging Estimators)...',
      'Computing Gradient Overrides via XGBoost v3.4 pipeline...',
      'Measuring Leaf-wise split speeds with LightGBM GBDT...',
      'Mapping Deep Neural Net (MLP) multi-layer activation outputs...',
      'Calculating SHAP/LIME explainability feature attributions...',
      'Selecting optimal model and formulating trust recommendations...'
    ];

    let currentLogIndex = 0;
    const interval = setInterval(() => {
      if (currentLogIndex < logs.length) {
        setAnalysisProgress(prev => [...prev, logs[currentLogIndex]]);
        currentLogIndex++;
      } else {
        clearInterval(interval);
        
        // Final evaluation
        const result = analyzeTransactionLogic(transaction);
        setAnalysisResult(result);
        setIsAnalyzing(false);

        // Append to parent audit logging system
        const newAudit: AuditRecord = {
          id: `AUD-${Math.floor(Math.random() * 90000) + 10000}`,
          timestamp: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString(),
          transactionId: transaction.id,
          amount: transaction.amount,
          type: transaction.type,
          merchant: transaction.merchant,
          primaryModel: 'XGBoost v3.4',
          trustScore: result.trustScore,
          riskLevel: result.riskLevel,
          recommendation: result.recommendation,
          decisionBy: 'Guardian AI Engine v2.1',
          notes: `Simultaneous multi-model consensus reached. Trust Score computed at ${result.trustScore}/100. Key attribution: ${result.xaiInsights[0]?.description || 'No severe anomalies.'}`
        };
        onAuditLogged(newAudit);
      }
    }, 450); // Fast but readable progression
  };

  // Automatically reset analysis result if transaction changes, so they MUST click Analyze Transaction
  useEffect(() => {
    setAnalysisResult(null);
  }, [transaction]);

  const getRiskColorClasses = (level: RiskLevel) => {
    switch (level) {
      case 'Low': 
        return {
          text: 'text-emerald-400',
          bg: 'bg-emerald-500/10',
          border: 'border-emerald-500/30',
          glow: 'shadow-[0_0_15px_rgba(16,185,129,0.2)]',
          label: 'Low Risk'
        };
      case 'Medium': 
        return {
          text: 'text-amber-400',
          bg: 'bg-amber-500/10',
          border: 'border-amber-500/30',
          glow: 'shadow-[0_0_15px_rgba(245,158,11,0.25)]',
          label: 'Medium Risk'
        };
      case 'High': 
        return {
          text: 'text-rose-400',
          bg: 'bg-rose-500/10',
          border: 'border-rose-500/30',
          glow: 'shadow-[0_0_15px_rgba(244,63,94,0.35)]',
          label: 'High Risk'
        };
      case 'Critical': 
        return {
          text: 'text-red-500',
          bg: 'bg-red-600/15',
          border: 'border-red-500/40',
          glow: 'shadow-[0_0_20px_rgba(239,68,68,0.5)]',
          label: 'Critical Risk'
        };
    }
  };

  const getRecIcon = (rec: Recommendation) => {
    switch (rec) {
      case 'Approve Transaction': 
        return <ShieldCheck className="w-8 h-8 text-emerald-400 animate-pulse" />;
      case 'Review Transaction': 
        return <AlertTriangle className="w-8 h-8 text-amber-400" />;
      case 'Block Transaction': 
        return <ShieldAlert className="w-8 h-8 text-rose-500 animate-bounce" />;
    }
  };

  // Client-side report compilation and downloader
  const handleDownloadReport = () => {
    if (!analysisResult || !transaction) return;

    const reportContent = `================================================================================
PAYTM GUARDIAN AI - FRAUD ANALYSIS COMPLIANCE REPORT
Generated: ${new Date().toISOString()}
================================================================================

[TRANSACTION DETAILS]
Transaction Reference ID : ${transaction.id}
User Association ID      : ${transaction.userId} (${transaction.userName})
Transaction Category/Type: ${transaction.type}
Financial Volume        : INR ${transaction.amount.toLocaleString('en-IN')}
Interacting Merchant     : ${transaction.merchant}
Device Hardware Finger   : ${transaction.device}
IP Location Origin      : ${transaction.location}
IP Network Address       : ${transaction.ipAddress}
Historical Weekly Volume : INR ${transaction.averageWeeklyAmount.toLocaleString('en-IN')}

[GUARDIAN AI DECISION ENGINE MATRIX]
Net Security Trust Score : ${analysisResult.trustScore} / 100
Evaluated Fraud Risk     : ${analysisResult.riskLevel.toUpperCase()} RISK
Gate Action Advice      : ${analysisResult.recommendation.toUpperCase()}

[SIMULTANEOUS CLASSIFIER TOURNAMENT OUTCOMES]
XGBoost v3.4 Confidence           : ${Math.round(analysisResult.modelOutputs['model-xgb'].confidence * 100)}% (Verdict: ${analysisResult.modelOutputs['model-xgb'].risk} Risk)
LightGBM v2.8 Confidence          : ${Math.round(analysisResult.modelOutputs['model-lgb'].confidence * 100)}% (Verdict: ${analysisResult.modelOutputs['model-lgb'].risk} Risk)
Random Forest Ensemble Confidence : ${Math.round(analysisResult.modelOutputs['model-rf'].confidence * 100)}% (Verdict: ${analysisResult.modelOutputs['model-rf'].risk} Risk)
Deep Neural Net Core Confidence   : ${Math.round(analysisResult.modelOutputs['model-nn'].confidence * 100)}% (Verdict: ${analysisResult.modelOutputs['model-nn'].risk} Risk)
Logistic Regression Confidence    : ${Math.round(analysisResult.modelOutputs['model-lr'].confidence * 100)}% (Verdict: ${analysisResult.modelOutputs['model-lr'].risk} Risk)
SVM RBF-Kernel Confidence         : ${Math.round(analysisResult.modelOutputs['model-svm'].confidence * 100)}% (Verdict: ${analysisResult.modelOutputs['model-svm'].risk} Risk)

[EXPLAINABLE AI (XAI) DECISION ATTRIBUTIONS]
${analysisResult.xaiInsights.map((insight, idx) => `${idx + 1}. [${insight.scoreEffect > 0 ? 'DANGER' : 'SECURE'}] ${insight.factor} [Adjustment: ${insight.scoreEffect > 0 ? '-' : '+'}${Math.abs(insight.scoreEffect)} pts]
   - Detail: ${insight.description}`).join('\n')}

================================================================================
MEMO: This is an automated analytical ledger file compiled for Paytm Compliance 
and FinSec audit criteria. Built with high-fidelity Explainable AI (XAI).
SECURE TOKEN SECURITY SIGNATURE: SHA-256-${Math.random().toString(36).substring(2, 12).toUpperCase()}
================================================================================`;

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Paytm_GuardianAI_Report_${transaction.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Compute active colors
  const activeStyles = analysisResult ? getRiskColorClasses(analysisResult.riskLevel) : null;

  // Render trust score circular SVG Gauge
  const renderScoreGauge = (score: number) => {
    const radius = 55;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    let scoreColor = "stroke-emerald-400";
    if (score < 25) scoreColor = "stroke-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]";
    else if (score < 55) scoreColor = "stroke-rose-400";
    else if (score < 80) scoreColor = "stroke-amber-400";

    return (
      <div className="relative flex items-center justify-center w-36 h-36" id="gauge-svg-container">
        <svg className="w-full h-full transform -rotate-90">
          {/* Background circle */}
          <circle 
            cx="72" 
            cy="72" 
            r={radius} 
            className="stroke-slate-800 fill-none" 
            strokeWidth="10" 
          />
          {/* Progress circle */}
          <circle 
            cx="72" 
            cy="72" 
            r={radius} 
            className={`${scoreColor} fill-none transition-all duration-1000 ease-out`} 
            strokeWidth="10" 
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute flex flex-col items-center justify-center text-center">
          <span className="text-3xl font-black font-mono tracking-tighter text-white">{score}</span>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Trust Rank</span>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6" id="guardian-workspace">
      
      {/* Top Console State Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl" id="console-welcome-card">
        
        {/* Banner with secure neon lines */}
        <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-cyan-950 p-6 border-b border-slate-800 relative flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(14,165,233,0.1),transparent)] pointer-events-none" />
          
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-400/20 to-blue-500/10 border border-cyan-500/30 flex items-center justify-center shadow-inner">
              <Cpu className="w-7 h-7 text-cyan-400 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-extrabold text-white tracking-tight">Guardian AI Workspace</h2>
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded-full uppercase tracking-widest">
                  Live ML Node
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1 max-w-lg">
                Decision-support layer assessing user device habits, telemetry network metrics, and geolocations in real time.
              </p>
            </div>
          </div>

          <div className="flex-shrink-0">
            {transaction && !isAnalyzing && !analysisResult && (
              <button
                id="analyze-transaction-btn"
                onClick={handleAnalyze}
                className="w-full md:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-extrabold text-sm tracking-wide shadow-lg shadow-cyan-400/20 active:scale-95 transition-all duration-150 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4.5 h-4.5" />
                Analyze Transaction
              </button>
            )}

            {isAnalyzing && (
              <div className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800 border border-slate-700 text-cyan-400 text-xs font-bold font-mono">
                <RotateCw className="w-4 h-4 animate-spin" />
                Executing simultaneous nodes...
              </div>
            )}

            {analysisResult && (
              <button
                onClick={handleDownloadReport}
                className="w-full md:w-auto px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white hover:text-cyan-400 text-xs font-bold transition flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Report (.txt)
              </button>
            )}
          </div>
        </div>

        {/* Dynamic Inner Body */}
        <div className="p-6">
          {!transaction ? (
            /* Empty selection state instruction block */
            <div className="p-10 text-center text-slate-500 border-2 border-dashed border-slate-800 rounded-2xl" id="empty-workspace-state">
              <Cpu className="w-12 h-12 mx-auto stroke-1 mb-3 text-slate-600 animate-pulse" />
              <h4 className="text-slate-300 font-bold mb-1 col-span-2">No transaction loaded from the pool</h4>
              <p className="text-xs max-w-md mx-auto">
                Select one of the simulated Paytm transaction scenario checklists on the left or design customized variables, then trigger "Analyze Transaction".
              </p>
            </div>
          ) : isAnalyzing ? (
            /* Parallel Loading State Matrix */
            <div className="space-y-4 text-left p-4 bg-slate-950/40 rounded-2xl border border-slate-800" id="analysis-processing-container">
              <div className="flex justify-between items-center border-b border-slate-800 pb-2 mb-3">
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Tournament Consensus Progress</span>
                <span className="text-[10px] font-mono text-cyan-400">Nodes analyzed: {analysisProgress.length}/8</span>
              </div>
              
              <div className="space-y-2.5 text-xs font-mono text-slate-300">
                {analysisProgress.map((prog, i) => (
                  <div key={i} className="flex items-start gap-2.5 animate-fadeIn">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span>{prog}</span>
                  </div>
                ))}
                
                {analysisProgress.length < 8 && (
                  <div className="flex items-start gap-2.5 pl-0.5">
                    <span className="w-3 h-3 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin mt-1 flex-shrink-0" />
                    <span className="text-slate-400 italic">Interrogating boundary layer coefficients...</span>
                  </div>
                )}
              </div>
            </div>
          ) : analysisResult && activeStyles ? (
            /* Active Analysis Report Panel */
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn" id="active-analysis-report">
              
              {/* Score gauge and overall results visual */}
              <div className={`p-6 bg-slate-950/40 border rounded-2xl flex flex-col items-center justify-center min-h-[260px] text-center ${activeStyles.border} ${activeStyles.glow} relative`}>
                <div className="absolute top-4 right-4 bg-slate-900 border border-slate-800 text-[10px] font-mono font-bold px-2 py-0.5 rounded text-slate-300">
                  Target Vector: {transaction.id}
                </div>
                
                {renderScoreGauge(analysisResult.trustScore)}
                
                <div className="mt-4">
                  <span className={`text-base font-black px-3 py-1 rounded-full text-xs uppercase tracking-widest ${activeStyles.bg} ${activeStyles.text} border ${activeStyles.border}`}>
                    {activeStyles.label} Detected
                  </span>
                  
                  <div className="mt-4 flex flex-col items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Recommended Gate Action</span>
                    <div className="flex items-center gap-2 mt-1">
                      {getRecIcon(analysisResult.recommendation)}
                      <strong className="text-white font-extrabold text-base tracking-tight">{analysisResult.recommendation}</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Transaction Context Quick Details */}
              <div className="p-6 bg-slate-950/20 border border-slate-800 rounded-2xl flex flex-col justify-between text-left lg:col-span-2">
                <div>
                  <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Transaction Subject Dossier</h4>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <span className="text-[10px] text-slate-500 block uppercase font-semibold">User Account</span>
                      <strong className="text-slate-200 text-sm block truncate">{transaction.userName}</strong>
                      <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded uppercase font-bold">{transaction.userType} level</span>
                    </div>
                    
                    <div>
                      <span className="text-[10px] text-slate-500 block uppercase font-semibold">Target Amount</span>
                      <strong className="text-cyan-400 text-base block font-mono">₹{transaction.amount.toLocaleString('en-IN')}</strong>
                      <span className="text-[10px] text-slate-400">Mean weekly: ₹{transaction.averageWeeklyAmount.toLocaleString('en-IN')}</span>
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-500 block uppercase font-semibold">Interaction Device</span>
                      <strong className="text-slate-200 text-xs block truncate" title={transaction.device}>{transaction.device}</strong>
                      <span className={`text-[9px] font-bold uppercase ${transaction.isKnownDevice ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {transaction.isKnownDevice ? 'Registered OK' : 'New/Unmapped ID'}
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-500 block uppercase font-semibold">Location Region</span>
                      <strong className="text-slate-200 text-xs block truncate">{transaction.location}</strong>
                      <span className={`text-[9px] font-bold uppercase ${transaction.isKnownLocation ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {transaction.isKnownLocation ? 'Frequent GPS Zone' : 'Displaced GPS Coordinate'}
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-500 block uppercase font-semibold">Network Gateway IP</span>
                      <strong className="text-slate-200 text-xs block font-mono truncate">{transaction.ipAddress}</strong>
                      <span className={`text-[9px] font-bold uppercase ${transaction.isKnownIP ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {transaction.isKnownIP ? 'Trusted Provider' : 'Hosting / Unidentified IP'}
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-500 block uppercase font-semibold">Hourly activity velocity</span>
                      <strong className="text-slate-200 text-xs block font-mono">{transaction.frequencyPerHour} hits/hour</strong>
                      <span className={`text-[9px] font-bold uppercase ${transaction.frequencyPerHour > 5 ? 'text-rose-400 animate-pulse' : 'text-slate-400'}`}>
                        {transaction.frequencyPerHour > 5 ? 'Velocity Spike' : 'Stable Rate'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-800/60 flex flex-wrap justify-between items-center gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <span className="text-xs text-slate-300 font-bold">Consensus Champion Model:</span>
                    <span className="text-xs text-cyan-400 font-mono font-bold bg-cyan-950 px-2 py-0.5 border border-cyan-800/40 rounded">
                      XGBoost v3.4 (Prediction: {(analysisResult.modelOutputs['model-xgb'].confidence * 100).toFixed(0)}% Confid.)
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">HASH: MD5-{transaction.id}</span>
                </div>
              </div>

            </div>
          ) : (
            /* Loaded but waiting scenario layout */
            <div className="p-8 text-center text-slate-400 bg-slate-950/25 border border-slate-800/80 rounded-2xl flex flex-col items-center justify-center space-y-3" id="loaded-pending-trigger">
              <Cpu className="w-10 h-10 text-cyan-400 animate-spin" style={{ animationDuration: '3s' }} />
              <div>
                <h4 className="text-slate-300 font-bold text-sm">Transaction {transaction.id} Loaded Successfully</h4>
                <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
                  Click the <strong className="text-cyan-400">"Analyze Transaction"</strong> button above to execute 6 ML algorithms simultaneously and calculate the Explainable AI (XAI) attributions.
                </p>
              </div>
            </div>
          )}
        </div>

      </div>

      {/* Embedded Explainable AI Decoders: Activated when analysis is present */}
      {analysisResult && (
        <div className="grid grid-cols-1 gap-6 animate-fadeIn" id="g-analysis-visuals">
          <Xaidecoder 
            featureImportances={analysisResult.featureImportances} 
            xaiInsights={analysisResult.xaiInsights} 
            trustScore={analysisResult.trustScore} 
          />
          <ModelRanker 
            modelOutputs={analysisResult.modelOutputs} 
            selectedModelId={analysisResult.selectedModelId} 
          />
        </div>
      )}

    </div>
  );
}
