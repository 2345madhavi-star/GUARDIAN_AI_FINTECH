/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import TransactionSelector from './components/TransactionSelector';
import GuardianConsole from './components/GuardianConsole';
import AuditTrail from './components/AuditTrail';
import { Transaction, AuditRecord, PaytmFeature } from './types';
import { MOCK_TRANSACTIONS, INITIAL_AUDIT_LOGS, PAYTM_FEATURES } from './utils/mockData';
import { 
  ShieldCheck, AlertTriangle, ShieldAlert, Cpu, 
  Search, Bell, Menu, Shield, BarChart3, HelpCircle, 
  FileText, CheckCircle2, RefreshCw, Sparkles, LogOut, 
  Activity, Star, Globe, Settings, UserCheck, AlertOctagon 
} from "lucide-react";

export default function App() {
  const [selectedFeatureId, setSelectedFeatureId] = useState<string>('guardian_ai');
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(MOCK_TRANSACTIONS[0]);
  const [auditLogs, setAuditLogs] = useState<AuditRecord[]>(INITIAL_AUDIT_LOGS);
  
  // Custom mobile sidebar toggle
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Selector handlers
  const handleSelectTransaction = (txn: Transaction) => {
    setSelectedTransaction(txn);
  };

  const handleAddNewTransaction = (newTxn: Transaction) => {
    setTransactions(prev => [newTxn, ...prev]);
    setSelectedTransaction(newTxn);
  };

  const handleAddComment = (logId: string, text: string) => {
    setAuditLogs(prev => prev.map(log => log.id === logId ? { ...log, decisionBy: text } : log));
  };

  const handleClearLogs = () => {
    setAuditLogs([]);
  };

  // Compute stats metrics dynamically based on audit logs
  const totalAnalyzed = auditLogs.length;
  const avgTrustScore = totalAnalyzed > 0 
    ? Math.round(auditLogs.reduce((acc, curr) => acc + curr.trustScore, 0) / totalAnalyzed) 
    : 100;

  const blockedCount = auditLogs.filter(l => l.recommendation === 'Block Transaction').length;
  const reviewCount = auditLogs.filter(l => l.recommendation === 'Review Transaction').length;
  const approvedCount = auditLogs.filter(l => l.recommendation === 'Approve Transaction').length;

  // Selected standard feature metadata if they click on another item in Paytm list
  const activeFeature = PAYTM_FEATURES.find(f => f.id === selectedFeatureId);

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-slate-950 text-slate-100" id="main-application-frame">
      
      {/* Mobile Header bar */}
      <div className="lg:hidden bg-slate-900 border-b border-slate-800 p-4 flex justify-between items-center" id="mobile-header">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center">
            <span className="text-white font-black text-sm">p</span>
          </div>
          <span className="font-extrabold text-white tracking-tight">paytm <span className="text-cyan-400 font-medium">Guardian</span></span>
        </div>
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
          className="p-1 rounded bg-slate-800 text-slate-300 hover:text-white"
          id="mobile-menu-hamburger"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Sidebar Controller (responsive drawer) */}
      <div className={`${mobileMenuOpen ? 'block' : 'hidden'} lg:block absolute lg:relative z-40 w-full lg:w-auto`}>
        {/* Overlay background for mobile close click */}
        {mobileMenuOpen && (
          <div 
            onClick={() => setMobileMenuOpen(false)} 
            className="fixed inset-0 bg-black/60 z-30 lg:hidden" 
          />
        )}
        <div className="relative z-40">
          <Sidebar 
            selectedFeatureId={selectedFeatureId} 
            onSelectFeature={(id) => {
              setSelectedFeatureId(id);
              setMobileMenuOpen(false); // Auto close mobile menu
            }} 
          />
        </div>
      </div>

      {/* Main Content Workspace viewport */}
      <div className="flex-1 flex flex-col min-w-0" id="main-workspace-scroller">
        
        {/* Security Global Banner Header */}
        <header className="bg-slate-900/40 border-b border-slate-800 p-4 px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4" id="header-banner">
          <div className="flex items-center gap-2.5 text-left">
            <Shield className="w-5 h-5 text-cyan-400" />
            <div>
              <h1 className="text-sm font-extrabold text-white uppercase tracking-wider">Paytm SecOps Command Hub</h1>
              <p className="text-[11px] text-slate-400">Node Cluster: AP-SOUTH-1-MUMBAI | ML Agent: v2.4-stable</p>
            </div>
          </div>

          {/* Quick Real-Time Metrics Overview */}
          <div className="flex flex-wrap items-center gap-4 text-xs" id="quick-sum-counters">
            <div className="bg-slate-900/60 border border-slate-800/80 px-3 py-1.5 rounded-xl">
              <span className="text-slate-500 font-bold block text-[9px] uppercase tracking-wider">Risk Index (Avg Pool)</span>
              <strong className="text-cyan-400 font-mono text-sm">{avgTrustScore}/100</strong>
            </div>

            <div className="bg-slate-900/60 border border-slate-800/80 px-3 py-1.5 rounded-xl">
              <span className="text-slate-500 font-bold block text-[9px] uppercase tracking-wider">Gate Interventions</span>
              <strong className="text-rose-400 font-mono text-sm">
                {blockedCount} <span className="text-slate-500 text-xs font-normal">blocked</span> / {reviewCount} <span className="text-slate-500 text-xs font-normal">reviews</span>
              </strong>
            </div>

            <div className="bg-slate-900/60 border border-slate-800/80 px-3 py-1.5 rounded-xl flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <div>
                <span className="text-slate-500 font-bold block text-[9px] uppercase tracking-wider">Secured Streams</span>
                <strong className="text-emerald-400 font-mono text-sm">{approvedCount} safe</strong>
              </div>
            </div>
          </div>
        </header>

        {/* Content viewport conditional rendering */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 custom-scrollbar" id="workspace-main">
          {selectedFeatureId === 'guardian_ai' ? (
            /* Active Guardian AI feature dashboard layout */
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 align-start" id="guardian-grid-layout">
              {/* Left Column: Transaction Simulation Pool Selector */}
              <div className="xl:col-span-1" id="left-column-simulation">
                <TransactionSelector 
                  selectedTransaction={selectedTransaction} 
                  onSelectTransaction={handleSelectTransaction}
                  onAddNewTransaction={handleAddNewTransaction}
                />
              </div>

              {/* Right Column: Active Guardian Workstage Dashboard + Charts */}
              <div className="xl:col-span-2 space-y-6" id="right-column-analytical">
                <GuardianConsole 
                  transaction={selectedTransaction} 
                  onAuditLogged={(newRecord) => setAuditLogs(prev => [newRecord, ...prev])}
                />
                
                {/* Embed Compliance Log Log trail underneath console */}
                <AuditTrail 
                  logs={auditLogs}
                  onAddComment={handleAddComment}
                  onClearLogs={handleClearLogs}
                />
              </div>
            </div>
          ) : (
            /* Standard Paytm list details page with Guardian AI security shield summary */
            <div className="max-w-4xl mx-auto space-y-6 text-left animate-fadeIn" id="standard-mock-feature-container">
              
              {/* Header card introducing standard asset and guardian link */}
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 relative overflow-hidden flex flex-col gap-6">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-600/10 to-transparent pointer-events-none rounded-full" />
                
                <div className="flex items-start justify-between">
                  <span className="text-[10px] font-bold text-blue-400 bg-blue-950 px-3 py-1 rounded-full uppercase tracking-wider">
                    Paytm Product Matrix: {activeFeature?.category}
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">Node Identifier: PF-{activeFeature?.id.toUpperCase()}</span>
                </div>

                <div className="space-y-3">
                  <h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
                    {activeFeature?.name}
                  </h2>
                  <p className="text-slate-300 text-sm leading-relaxed max-w-2xl">
                    This represents Paytm's standard transactional service gateway, used daily by millions of merchants and consumers across India for rapid financial clearances.
                  </p>
                </div>

                {/* Secure shield status indicator stating Guardian AI protects this */}
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                      <ShieldCheck className="w-6 h-6 text-emerald-400" />
                    </div>
                    <div>
                      <strong className="text-white text-xs block">Secured by Guardian AI Node</strong>
                      <span className="text-[11px] text-slate-400">All data patterns routed through concurrent machine learning classification lines in background mode.</span>
                    </div>
                  </div>
                  
                  <span className="bg-emerald-500 text-slate-950 font-black text-[10px] uppercase px-2.5 py-1 rounded tracking-wider">
                    Active Protection
                  </span>
                </div>
              </div>

              {/* Standard Flow Simulation interactive widget */}
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
                <h3 className="font-bold text-white text-base">Test Security Coverage</h3>
                <p className="text-xs text-slate-400">
                  You can simulate how Paytm's security layer protects standard {activeFeature?.name} actions. Click the button below to open the dedicated Guardian AI model-ranking console, select or create anomalous transaction vectors, and compare classifiers simultaneously.
                </p>

                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center gap-3 text-xs text-slate-300">
                  <Cpu className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                  <span>
                    To run Random Forest, XGBoost, and neural networks, launch the main evaluation engine directly.
                  </span>
                </div>

                <button 
                  id="nav-to-guardian-from-standard"
                  onClick={() => setSelectedFeatureId('guardian_ai')}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition"
                >
                  Configure & Run Guardian AI &rarr;
                </button>
              </div>

            </div>
          )}
        </main>
      </div>

    </div>
  );
}
