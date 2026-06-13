/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MLModel, RiskLevel } from '../types';
import { BASE_ML_MODELS } from '../utils/mockData';
import { BarChart, CheckCircle, Zap, ShieldAlert, Cpu, Award, Timer, LineChart, AlertCircle } from 'lucide-react';

interface ModelRankerProps {
  modelOutputs: { [modelId: string]: { risk: RiskLevel; confidence: number } };
  selectedModelId: string;
}

export default function ModelRanker({ modelOutputs, selectedModelId }: ModelRankerProps) {
  
  // Sort state
  const [sortBy, setSortBy] = useState<'roc' | 'f1' | 'time' | 'confidence'>('roc');

  // Map state predictions
  const modelsWithPredictions = BASE_ML_MODELS.map(model => {
    const livePred = modelOutputs[model.id];
    return {
      ...model,
      liveRisk: livePred?.risk || 'Low',
      liveConfidence: livePred?.confidence || model.predictionConfidence
    };
  });

  // Sorting function
  const sortedModels = [...modelsWithPredictions].sort((a, b) => {
    if (sortBy === 'roc') return b.metrics.rocAuc - a.metrics.rocAuc;
    if (sortBy === 'f1') return b.metrics.f1Score - a.metrics.f1Score;
    if (sortBy === 'time') return a.metrics.inferenceTimeMs - b.metrics.inferenceTimeMs; // lower is better
    if (sortBy === 'confidence') return b.liveConfidence - a.liveConfidence;
    return 0;
  });

  // Best model is always computed as the one that resolves with optimal accuracy & robust ROC-AUC.
  // We can tag the top model in current sorting with "Winner Rank 1"
  const getRiskColor = (risk: RiskLevel) => {
    switch (risk) {
      case 'Low': return 'text-emerald-400 bg-emerald-500/15 border-emerald-500/20';
      case 'Medium': return 'text-amber-400 bg-amber-500/15 border-amber-500/20';
      case 'High': return 'text-rose-400 bg-rose-500/15 border-rose-500/20';
      case 'Critical': return 'text-red-400 bg-red-600/25 border-red-500/30 font-bold';
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col space-y-5" id="model-ranker-panel">
      
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4" id="ranker-header">
        <div>
          <span className="text-[10px] font-bold text-cyan-400 bg-blue-950 px-2 py-0.5 rounded-full uppercase tracking-widest border border-blue-900/40">
            Automated Model Tournament
          </span>
          <h3 className="text-white font-bold text-base mt-2 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-cyan-400" />
            Simultaneous Multi-Model Ranker
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Comparing 6 Classifiers concurrently over standard metric dimensions and execution overhead.
          </p>
        </div>

        {/* Sort Controllable Buttons */}
        <div className="flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 gap-1" id="ranker-sorts">
          <button
            onClick={() => setSortBy('roc')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              sortBy === 'roc' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Sort by ROC-AUC
          </button>
          <button
            onClick={() => setSortBy('f1')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              sortBy === 'f1' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            F1-Score
          </button>
          <button
            onClick={() => setSortBy('time')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              sortBy === 'time' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Inference Time
          </button>
          <button
            onClick={() => setSortBy('confidence')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              sortBy === 'confidence' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Confidence
          </button>
        </div>
      </div>

      {/* Grid of ML model comparison reports */}
      <div className="overflow-x-auto" id="model-table-container">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
              <th className="py-3 px-2">Rank & Model Identifier</th>
              <th className="py-3 px-2">Decision Prediction</th>
              <th className="py-3 px-2 text-right">Confidence Score</th>
              <th className="py-3 px-2 text-center">F1 / ROC-AUC Matrix</th>
              <th className="py-3 px-2 text-right">Inference Speed</th>
              <th className="py-3 px-2 text-right">Node State</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-xs">
            {sortedModels.map((model, idx) => {
              const isFirst = idx === 0;
              const isSelected = model.id === selectedModelId;
              const f1Percentage = `${Math.round(model.metrics.f1Score * 100)}%`;
              const rocAucPercentage = `${Math.round(model.metrics.rocAuc * 100)}%`;

              return (
                <tr 
                  id={`rank-row-${model.id}`}
                  key={model.id} 
                  className={`transition hover:bg-slate-800/40 ${
                    isSelected ? 'bg-slate-800/60 bg-blue-500/5' : ''
                  }`}
                >
                  {/* Name and Rank Badge */}
                  <td className="py-3.5 px-2">
                    <div className="flex items-center gap-2.5">
                      {isFirst ? (
                        <span className="w-6 h-6 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 flex items-center justify-center font-black text-xs shadow-md shadow-amber-500/20" title="Champion Model">
                          🏆
                        </span>
                      ) : (
                        <span className="w-6 h-6 rounded bg-slate-800 text-slate-400 flex items-center justify-center font-bold text-xs">
                          #{idx + 1}
                        </span>
                      )}
                      
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-white text-sm">{model.name}</span>
                          {isSelected && (
                            <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-[9px] px-1 rounded font-bold uppercase tracking-wider">
                              In Production
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-slate-400 max-w-sm mt-0.5 line-clamp-1">{model.description}</p>
                      </div>
                    </div>
                  </td>

                  {/* Prediction Tag */}
                  <td className="py-3.5 px-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border transition duration-500 ${getRiskColor(model.liveRisk)}`}>
                      {model.liveRisk} Risk
                    </span>
                  </td>

                  {/* Live Confidence */}
                  <td className="py-3.5 px-2 text-right font-mono font-bold text-slate-200">
                    <div className="flex items-center justify-end gap-1.5">
                      <span>{(model.liveConfidence * 100).toFixed(0)}%</span>
                      {/* confidence micro bar */}
                      <div className="w-12 h-1.5 bg-slate-950 rounded-full overflow-hidden flex-shrink-0">
                        <div 
                          className="h-full bg-cyan-400" 
                          style={{ width: `${model.liveConfidence * 100}%` }}
                        />
                      </div>
                    </div>
                  </td>

                  {/* Metrics comparison mini double grid */}
                  <td className="py-3.5 px-2">
                    <div className="flex items-center justify-center gap-4 text-[10px] font-mono">
                      <div>
                        <span className="text-slate-400">F1:</span>{' '}
                        <strong className="text-slate-200">{model.metrics.f1Score.toFixed(3)}</strong>
                      </div>
                      <div className="w-px h-3 bg-slate-800" />
                      <div>
                        <span className="text-slate-400">ROC:</span>{' '}
                        <strong className="text-cyan-400">{model.metrics.rocAuc.toFixed(3)}</strong>
                      </div>
                    </div>
                  </td>

                  {/* Inference Latency */}
                  <td className="py-3.5 px-2 text-right">
                    <div className="flex items-center justify-end gap-1 text-[11px] font-mono font-medium">
                      <Timer className={`w-3.5 h-3.5 ${model.metrics.inferenceTimeMs < 1 ? 'text-emerald-400' : (model.metrics.inferenceTimeMs < 3 ? 'text-slate-400' : 'text-amber-400')}`} />
                      <span className={model.metrics.inferenceTimeMs < 1 ? 'text-emerald-400 font-bold' : 'text-slate-300'}>
                        {model.metrics.inferenceTimeMs.toFixed(2)} ms
                      </span>
                    </div>
                  </td>

                  {/* Status Node */}
                  <td className="py-3.5 px-1 text-right">
                    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                      model.status === 'optimal' 
                        ? 'bg-emerald-500/10 text-emerald-400' 
                        : (model.status === 'stable' ? 'bg-slate-800 text-slate-400' : 'bg-rose-500/10 text-rose-400 animate-pulse')
                    }`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${
                        model.status === 'optimal' ? 'bg-emerald-400' : (model.status === 'stable' ? 'bg-slate-500' : 'bg-rose-400')
                      }`} />
                      {model.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Under-The-Hood XAI Model Decision boundaries note */}
      <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 text-xs flex gap-2.5 items-start text-slate-400 text-left">
        <AlertCircle className="w-4.5 h-4.5 text-cyan-400 flex-shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-slate-300">Model Rank Selection Criteria:</strong> The automated tournament evaluates the current live data vector against stored mathematical targets. While SVM lists extreme dimensional separation boundaries, it remains <span className="text-rose-400 font-semibold">degraded</span> due to excessive <span className="underline">14.85ms</span> latency which breaches Paytm's real-time checkout limit guidelines (max 2ms). XGBoost or LightGBM is dynamically targeted for deployment execution.
        </p>
      </div>

    </div>
  );
}
