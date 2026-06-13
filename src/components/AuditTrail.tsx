/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AuditRecord, RiskLevel } from '../types';
import { FileText, Search, PlusCircle, Bookmark, CheckSquare, Trash2, Calendar } from 'lucide-react';

interface AuditTrailProps {
  logs: AuditRecord[];
  onAddComment: (logId: string, text: string) => void;
  onClearLogs: () => void;
}

export default function AuditTrail({ logs, onAddComment, onClearLogs }: AuditTrailProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeNotesInput, setActiveNotesInput] = useState<string | null>(null);
  const [draftNotes, setDraftNotes] = useState('');

  const filteredLogs = logs.filter(log => {
    return (
      log.transactionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.merchant.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.riskLevel.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.recommendation.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const getRiskStyle = (level: RiskLevel) => {
    switch (level) {
      case 'Low': return 'text-emerald-400 font-bold';
      case 'Medium': return 'text-amber-400 font-bold';
      case 'High': return 'text-rose-400 font-bold';
      case 'Critical': return 'text-red-400 font-extrabold animate-pulse';
    }
  };

  const handleNotesSubmit = (logId: string) => {
    onAddComment(logId, draftNotes);
    setActiveNotesInput(null);
    setDraftNotes('');
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col space-y-4" id="audit-trail-panel">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4" id="audit-header">
        <div>
          <h3 className="text-white font-bold text-base flex items-center gap-2">
            <FileText className="w-4.5 h-4.5 text-cyan-400" />
            Compliance Audit Trail & Investigation Log
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Official immutable security log tracking model predictions and investigator attributions for compliance audits.
          </p>
        </div>
        
        {/* Actions inside header */}
        <div className="flex items-center gap-2">
          {logs.length > 0 && (
            <button
              onClick={onClearLogs}
              className="px-3 py-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 text-xs transition flex items-center gap-1 border border-transparent hover:border-rose-500/20"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Reset Log
            </button>
          )}
        </div>
      </div>

      {/* Search Input Filter bar */}
      <div className="relative" id="audit-search-bar">
        <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
          <Search className="w-4 h-4" />
        </span>
        <input 
          type="text" 
          placeholder="Filter audit logs by Txn ID, Risk, Merchant, Recommendation..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
        />
      </div>

      {/* Tabular Audit Stream */}
      <div className="overflow-y-auto max-h-[350px] custom-scrollbar space-y-3" id="audit-stream">
        {filteredLogs.length === 0 ? (
          <div className="p-8 text-center text-slate-500 border border-dashed border-slate-800 rounded-xl">
            <Bookmark className="w-8 h-8 mx-auto stroke-1 mb-2 text-slate-600" />
            <p className="text-xs">No records correspond with your search filter indices.</p>
          </div>
        ) : (
          filteredLogs.map((log) => (
            <div 
              id={`audit-rec-${log.id}`}
              key={log.id} 
              className="bg-slate-950/40 border border-slate-800/80 rounded-xl p-4 text-left hover:bg-slate-950/80 transition"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/40 pb-2.5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="bg-slate-800 text-slate-300 font-mono px-2 py-0.5 rounded font-bold">
                    {log.id}
                  </span>
                  <span className="text-slate-500">•</span>
                  <span className="text-slate-300 font-semibold font-mono">{log.transactionId}</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-slate-400 font-semibold">₹{log.amount.toLocaleString('en-IN')}</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-slate-400">{log.type}</span>
                </div>
                
                {/* Score and level badge */}
                <div className="flex items-center gap-2">
                  <span className={`text-[11px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 ${getRiskStyle(log.riskLevel)}`}>
                    Score: {log.trustScore} ({log.riskLevel})
                  </span>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                    log.recommendation === 'Approve Transaction' 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                      : (log.recommendation === 'Block Transaction' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-amber-500/10 text-amber-500 border border-amber-500/20')
                  }`}>
                    {log.recommendation}
                  </span>
                </div>
              </div>

              {/* Log core and notes */}
              <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="md:col-span-2 text-xs text-slate-300">
                  <span className="text-[10px] font-bold text-slate-500 block uppercase tracking-wider mb-0.5">Automated Context Notes</span>
                  <p className="leading-relaxed font-light">{log.notes}</p>
                </div>
                
                <div className="text-xs text-slate-400 border-t md:border-t-0 md:border-l border-slate-800/60 pt-2.5 md:pt-0 md:pl-3.5">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Investigator Annotations</span>
                    {activeNotesInput !== log.id && (
                      <button
                        onClick={() => {
                          setActiveNotesInput(log.id);
                          setDraftNotes(log.decisionBy || '');
                        }}
                        className="text-[10px] text-cyan-400 hover:text-cyan-300 underline font-semibold"
                      >
                        Edit Notes
                      </button>
                    )}
                  </div>
                  
                  {activeNotesInput === log.id ? (
                    <div className="space-y-2 mt-1">
                      <textarea
                        value={draftNotes}
                        onChange={(e) => setDraftNotes(e.target.value)}
                        placeholder="Add manual investigator sign-off or notes..."
                        className="w-full bg-slate-950 border border-slate-800 rounded p-1.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                        rows={2}
                      />
                      <div className="flex justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => setActiveNotesInput(null)}
                          className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 text-[10px]"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => handleNotesSubmit(log.id)}
                          className="px-2 py-0.5 rounded bg-cyan-500 text-slate-950 font-bold text-[10px]"
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="italic text-[11px] leading-relaxed text-slate-400 bg-slate-950/60 p-2 rounded border border-slate-800/40">
                      {log.decisionBy ? `"${log.decisionBy}"` : '"No secondary compliance commentary recorded."'}
                    </p>
                  )}
                </div>
              </div>

              {/* Timestamp & metadata */}
              <div className="mt-3.5 pt-2.5 border-t border-slate-800/30 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-600" />
                  Evaluated on: {log.timestamp}
                </span>
                <span>Active Model Platform: <strong className="text-slate-400">{log.primaryModel}</strong></span>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}
