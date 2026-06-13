/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { FeatureImportance, XAIInsight } from '../types';
import { ShieldCheck, AlertTriangle, HelpCircle, Info, TrendingDown, Eye } from 'lucide-react';

interface XaidecoderProps {
  featureImportances: FeatureImportance[];
  xaiInsights: XAIInsight[];
  trustScore: number;
}

export default function Xaidecoder({ featureImportances, xaiInsights, trustScore }: XaidecoderProps) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col space-y-6" id="xai-decoder-panel">
      
      {/* Concept Header */}
      <div className="flex justify-between items-start" id="xai-header">
        <div>
          <span className="text-[10px] font-bold text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded-full uppercase tracking-widest border border-cyan-800/40">
            Explainable AI (XAI) Engine
          </span>
          <h3 className="text-white font-bold text-base mt-2 flex items-center gap-2">
            <Eye className="w-4.5 h-4.5 text-cyan-400" />
            Decision Attributions (SHAP/LIME Values)
          </h3>
          <p className="text-xs text-slate-400 mt-1">Mathematical features attributing to the score of <strong>{trustScore}/100</strong>.</p>
        </div>
        <div className="p-1 rounded bg-slate-800 text-slate-400" title="Values indicate the mathematical weight added or subtracted by our Model Pipeline">
          <HelpCircle className="w-4 h-4" />
        </div>
      </div>

      {/* Main Grid: Feature Weights bar-charts & Detailed Factor Attributions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="xai-grid">
        
        {/* Left Column: Feature Importance Bars (SVG rendering for high fidelity) */}
        <div className="space-y-4 text-left">
          <h4 className="text-slate-200 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800 pb-2">
            <TrendingDown className="w-4 h-4 text-emerald-400 rotate-90" />
            Global Feature Importance
          </h4>
          
          <div className="space-y-3.5">
            {featureImportances.map((f, i) => {
              const barWidth = `${Math.round(f.importanceWeight * 100)}%`;
              return (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300 font-medium">{f.featureName}</span>
                    <span className="font-mono text-cyan-400 text-[11px]">{(f.importanceWeight * 100).toFixed(1)}% weight</span>
                  </div>
                  
                  {/* Outer Bar */}
                  <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden flex">
                    <div 
                      className={`h-full rounded-full transition-all duration-800 delay-[${i * 100}ms] ${
                        f.impactDirection === 'negative' 
                          ? 'bg-gradient-to-r from-rose-500 to-red-400 shadow-[0_0_8px_rgba(244,63,94,0.4)]' 
                          : 'bg-gradient-to-r from-emerald-500 to-cyan-400'
                      }`}
                      style={{ width: barWidth }}
                    />
                  </div>
                  <p className="text-[10px] text-slate-400 leading-relaxed font-light">{f.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Local Fact Explanations */}
        <div className="space-y-4 text-left">
          <h4 className="text-slate-200 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800 pb-2">
            <Info className="w-4 h-4 text-cyan-400" />
            Instant Transaction Insights
          </h4>

          <div className="space-y-3 max-h-[290px] overflow-y-auto pr-1 custom-scrollbar">
            {xaiInsights.map((insight, index) => {
              const isDanger = insight.type === 'danger';
              return (
                <div 
                  key={index}
                  className={`p-3 rounded-xl border text-left transition ${
                    isDanger 
                      ? 'bg-red-500/5 border-red-950/45 hover:bg-red-500/10' 
                      : 'bg-emerald-500/5 border-emerald-950/45 hover:bg-emerald-500/10'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {isDanger ? (
                      <AlertTriangle className="w-4 h-4 text-rose-400 mt-0.5 flex-shrink-0" />
                    ) : (
                      <ShieldCheck className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    )}
                    
                    <div className="flex-1">
                      <div className="flex justify-between items-baseline gap-1">
                        <span className={`text-xs font-bold leading-none ${isDanger ? 'text-rose-400' : 'text-emerald-400'}`}>
                          {insight.factor}
                        </span>
                        <span className={`text-[11px] font-mono font-bold whitespace-nowrap px-1.5 py-0.5 rounded leading-none ${
                          isDanger ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        }`}>
                          {isDanger ? '-' : '+'}{Math.abs(insight.scoreEffect)} pts
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300 mt-1.5 leading-relaxed font-light">
                        {insight.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Mathematical Trust-Metric Equation Summary */}
      <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-400 text-left leading-relaxed">
        🔬 <span className="text-slate-200 font-semibold">Attribution Equation:</span> Baseline Safe Score (100) 
        {xaiInsights.map((insight, idx) => (
          <span key={idx}>
            {' '}{insight.type === 'danger' ? '−' : '+'} {Math.abs(insight.scoreEffect)} ({insight.factor.split(' ')[0]})
          </span>
        ))}
        {' '} = <strong className="text-cyan-400 font-mono">{trustScore} (Net Trust Rank)</strong>.
      </div>

    </div>
  );
}
