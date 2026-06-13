/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Send, QrCode, Phone, Receipt, Activity, Wallet, 
  ArrowRightLeft, Plane, TrendingUp, Banknote, 
  ShieldCheck, Store, Gift, Lock, Cpu, ChevronRight, Sparkles 
} from 'lucide-react';
import { PaytmFeature } from '../types';
import { PAYTM_FEATURES } from '../utils/mockData';

interface SidebarProps {
  selectedFeatureId: string;
  onSelectFeature: (id: string) => void;
}

export default function Sidebar({ selectedFeatureId, onSelectFeature }: SidebarProps) {
  // Group features by category
  const categories: { [key: string]: PaytmFeature[] } = {};
  PAYTM_FEATURES.forEach(feature => {
    if (!categories[feature.category]) {
      categories[feature.category] = [];
    }
    categories[feature.category].push(feature);
  });

  // Simple icon renderer map
  const renderIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case 'Send': return <Send className={className} />;
      case 'QrCode': return <QrCode className={className} />;
      case 'Phone': return <Phone className={className} />;
      case 'Receipt': return <Receipt className={className} />;
      case 'Activity': return <Activity className={className} />;
      case 'Wallet': return <Wallet className={className} />;
      case 'ArrowRightLeft': return <ArrowRightLeft className={className} />;
      case 'Plane': return <Plane className={className} />;
      case 'TrendingUp': return <TrendingUp className={className} />;
      case 'Banknote': return <Banknote className={className} />;
      case 'ShieldCheck': return <ShieldCheck className={className} />;
      case 'Store': return <Store className={className} />;
      case 'Gift': return <Gift className={className} />;
      case 'Lock': return <Lock className={className} />;
      case 'Cpu': return <Cpu className={className} />;
      default: return <Cpu className={className} />;
    }
  };

  return (
    <div className="bg-slate-900 text-white w-full lg:w-72 flex-shrink-0 flex flex-col border-r border-slate-800" id="paytm-sidebar">
      {/* Brand Header */}
      <div className="p-6 border-b border-slate-800 flex items-center justify-between" id="sidebar-header">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <span className="text-white font-black text-xl tracking-tight">p</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-cyan-400 bg-clip-text text-transparent">paytm</span>
              <span className="bg-cyan-500 text-[9px] text-slate-950 px-1 rounded font-bold uppercase tracking-widest">Core</span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium tracking-wider">Enterprise Security Hub</p>
          </div>
        </div>
      </div>

      {/* Feature Menu */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6" id="sidebar-categories">
        {Object.entries(categories).map(([category, items]) => (
          <div key={category} className="space-y-2">
            <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-widest pl-2">
              {category}
            </h4>
            <div className="space-y-1">
              {items.map(item => {
                const isSelected = selectedFeatureId === item.id;
                return (
                  <button
                    id={`feature-btn-${item.id}`}
                    key={item.id}
                    onClick={() => onSelectFeature(item.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-sm flex items-center justify-between transition-all duration-200 ${
                      isSelected
                        ? 'bg-blue-600 text-white font-semibold shadow-md shadow-blue-600/10 border-l-4 border-cyan-400 pl-2'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white group'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={`p-1 rounded-md transition-colors ${
                        isSelected ? 'bg-blue-700/50 text-white' : 'bg-slate-800 text-slate-400 group-hover:text-cyan-400'
                      }`}>
                        {renderIcon(item.icon, "w-4.5 h-4.5")}
                      </span>
                      <span>{item.name}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {item.isNew && (
                        <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-black text-[9px] px-1.5 py-0.5 rounded-full uppercase flex items-center gap-0.5 animate-pulse">
                          <Sparkles className="w-2.5 h-2.5" />
                          AI
                        </span>
                      )}
                      {!item.isNew && isSelected && (
                        <ChevronRight className="w-4 h-4 text-white opacity-80" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Mini Status Card footer */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/40 text-xs" id="sidebar-footer">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
          <div>
            <p className="text-slate-300 font-semibold text-[11px] uppercase tracking-wide">Guardian Node Online</p>
            <p className="text-slate-500 text-[10px]">Secure multi-model API linked</p>
          </div>
        </div>
      </div>
    </div>
  );
}
