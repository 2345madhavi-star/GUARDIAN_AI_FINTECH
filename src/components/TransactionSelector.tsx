/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Transaction } from '../types';
import { MOCK_TRANSACTIONS } from '../utils/mockData';
import { Plus, Flame, ShieldAlert, BadgeCheck, Shuffle, Sliders, Smartphone, MapPin, DollarSign, Clock } from 'lucide-react';

interface TransactionSelectorProps {
  selectedTransaction: Transaction | null;
  onSelectTransaction: (txn: Transaction) => void;
  onAddNewTransaction: (txn: Transaction) => void;
}

export default function TransactionSelector({ 
  selectedTransaction, 
  onSelectTransaction,
  onAddNewTransaction
}: TransactionSelectorProps) {

  // Form states for creating a custom transaction simulation
  const [isCreatingCustom, setIsCreatingCustom] = useState(false);
  const [amount, setAmount] = useState('15000');
  const [type, setType] = useState('UPI Payment');
  const [userName, setUserName] = useState('Rahul Verma');
  const [merchant, setMerchant] = useState('New Unknown Merchant (Virtual Store)');
  const [location, setLocation] = useState('New Delhi, India');
  const [device, setDevice] = useState('Smart Emulator VM v13');
  const [ipAddress, setIpAddress] = useState('192.168.1.102');
  const [frequencyPerHour, setFrequencyPerHour] = useState(1);
  const [averageWeeklyAmount, setAverageWeeklyAmount] = useState(4000);
  const [isKnownDevice, setIsKnownDevice] = useState(false);
  const [isKnownIP, setIsKnownIP] = useState(false);
  const [isKnownLocation, setIsKnownLocation] = useState(false);
  const [mismatchScore, setMismatchScore] = useState(6);

  // Quick preset generators
  const handleRandomize = () => {
    const locations = [
      'Mumbai, Central', 'Kolkata, Salt Lake', 'Chennai, OMR', 'Pune, Hinjewadi', 
      'Hyderabad, Gachibowli', 'Noida, Sector 62', 'London, UK (VPN)', 'Dubai, UAE'
    ];
    const devices = [
      'Samsung Galaxy S23 Ultra', 'Apple iPhone 15 Pro Max', 'Xiaomi Mi 13 Pro', 
      'Insecure rooted Android v10', 'MacBook Air Chrome OS', 'Host Linux Terminal'
    ];
    const merchants = [
      'Reliance Digital Store', 'Uber India Cab Services', 'Direct P2P Wallet Transfer', 
      'Unknown Betting Exchange', 'Premium Jewelry Showroom', 'Airtel Broadband Solutions'
    ];
    const types = ['UPI Payment', 'Scan & Pay (QR)', 'Wallet Transfer', 'Bill Payment', 'Money Transfer'];
    
    const randomAmt = Math.floor(Math.random() * 95000) + 100;
    const randomAvg = Math.floor(Math.random() * 30000) + 1000;
    
    const randomTxn: Transaction = {
      id: `TXN-${Math.floor(Math.random() * 9000) + 1000}`,
      userId: `USR-${Math.floor(Math.random() * 9000) + 1000}`,
      userName: ['Amit Patwardhan', 'Karan Johar', 'Neha Gupta', 'Subhash Chandra', 'Divya R.'][Math.floor(Math.random() * 5)],
      userType: ['Standard', 'Premium', 'New Active', 'Merchant'][Math.floor(Math.random() * 4)] as any,
      type: types[Math.floor(Math.random() * types.length)],
      amount: randomAmt,
      currency: 'INR',
      merchant: merchants[Math.floor(Math.random() * merchants.length)],
      location: locations[Math.floor(Math.random() * locations.length)],
      device: devices[Math.floor(Math.random() * devices.length)],
      ipAddress: `114.28.${Math.floor(Math.random() * 254)}.${Math.floor(Math.random() * 254)}`,
      timestamp: `2026-06-12 ${Math.floor(Math.random() * 12) + 1}:${Math.floor(Math.random() * 59).toString().padStart(2, '0')} ${Math.random() > 0.5 ? 'PM' : 'AM'}`,
      frequencyPerHour: Math.floor(Math.random() * 12) + 1,
      averageWeeklyAmount: randomAvg,
      isKnownDevice: Math.random() > 0.45,
      isKnownIP: Math.random() > 0.5,
      isKnownLocation: Math.random() > 0.4,
      mismatchScore: Math.floor(Math.random() * 10),
    };

    onAddNewTransaction(randomTxn);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newTxn: Transaction = {
      id: `TXN-NEW-${Math.floor(Math.random() * 9000) + 1000}`,
      userId: 'USR-CUSTOM',
      userName,
      userType: 'Standard',
      type,
      amount: parseFloat(amount) || 500,
      currency: 'INR',
      merchant,
      location,
      device,
      ipAddress,
      timestamp: `2026-06-12 04:15 PM`,
      frequencyPerHour: Number(frequencyPerHour),
      averageWeeklyAmount: Number(averageWeeklyAmount),
      isKnownDevice,
      isKnownIP,
      isKnownLocation,
      mismatchScore: Number(mismatchScore),
    };
    onAddNewTransaction(newTxn);
    setIsCreatingCustom(false);
  };

  // Helper labels for preset lists
  const getBadgeStyle = (txn: Transaction) => {
    if (txn.amount > 40000 && !txn.isKnownDevice) {
      return { bg: 'bg-rose-500/10 text-rose-400 border border-rose-500/20', icon: <Flame className="w-3.5 h-3.5" />, label: 'Anomaly' };
    }
    if (txn.mismatchScore > 6) {
      return { bg: 'bg-red-500/10 text-red-400 border border-red-500/20', icon: <ShieldAlert className="w-3.5 h-3.5" />, label: 'High Risk' };
    }
    if (txn.isKnownDevice && txn.isKnownLocation && txn.amount < txn.averageWeeklyAmount) {
      return { bg: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20', icon: <BadgeCheck className="w-3.5 h-3.5" />, label: 'Normal' };
    }
    return { bg: 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20', icon: <Sliders className="w-3.5 h-3.5 text-yellow-500" />, label: 'Irregular' };
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl flex flex-col overflow-hidden" id="txn-selector-card">
      {/* Title */}
      <div className="p-5 border-b border-slate-800 bg-slate-900/60 flex items-center justify-between" id="txn-selector-header">
        <div>
          <h3 className="text-white font-bold text-base flex items-center gap-2">
            <Sliders className="w-4.5 h-4.5 text-cyan-400" />
            Transaction Simulator Pool
          </h3>
          <p className="text-xs text-slate-400 mt-1">Select a Paytm scenario template or inject custom variables.</p>
        </div>
        <div className="flex gap-2">
          <button 
            id="random-generator-btn"
            onClick={handleRandomize} 
            className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition"
            title="Inject Random Transaction"
          >
            <Shuffle className="w-4 h-4" />
          </button>
          <button 
            id="open-custom-form-btn"
            onClick={() => setIsCreatingCustom(!isCreatingCustom)} 
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition duration-200"
          >
            <Plus className="w-3.5 h-3.5" />
            Custom Txn
          </button>
        </div>
      </div>

      {isCreatingCustom ? (
        /* Custom Simulator Formulation */
        <form onSubmit={handleCreateSubmit} className="p-5 space-y-4 max-h-[500px] overflow-y-auto custom-scrollbar" id="custom-txn-form">
          <div className="flex justify-between items-center bg-slate-800/40 p-2 rounded-lg border border-slate-800 mb-2">
            <span className="text-xs font-bold text-cyan-400">Custom Transaction Creator</span>
            <button 
              type="button" 
              onClick={() => setIsCreatingCustom(false)} 
              className="text-xs text-slate-400 hover:text-white font-semibold"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">User Name</label>
              <input 
                type="text" 
                value={userName} 
                onChange={(e) => setUserName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white text-xs focus:outline-none focus:border-cyan-400"
                required
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Payment Method</label>
              <select 
                value={type} 
                onChange={(e) => setType(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white text-xs focus:outline-none focus:border-cyan-400"
              >
                <option value="UPI Payment">UPI Payment</option>
                <option value="Scan & Pay (QR)">Scan & Pay (QR)</option>
                <option value="Wallet Transfer">Wallet Transfer</option>
                <option value="Bill Payment">Bill Payment</option>
                <option value="Money Transfer">Money Transfer</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Amount (INR)</label>
              <input 
                type="number" 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white text-xs focus:outline-none focus:border-cyan-400"
                required
                min="1"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Avg Weekly Amount</label>
              <input 
                type="number" 
                value={averageWeeklyAmount} 
                onChange={(e) => setAverageWeeklyAmount(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white text-xs focus:outline-none focus:border-cyan-400"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Merchant / Recipient</label>
            <input 
              type="text" 
              value={merchant} 
              onChange={(e) => setMerchant(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white text-xs focus:outline-none focus:border-cyan-400"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Location</label>
              <input 
                type="text" 
                value={location} 
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white text-xs focus:outline-none focus:border-cyan-400"
                required
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Device Name</label>
              <input 
                type="text" 
                value={device} 
                onChange={(e) => setDevice(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white text-xs focus:outline-none focus:border-cyan-400"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Hourly Txn Velocity</label>
              <input 
                type="number" 
                value={frequencyPerHour} 
                onChange={(e) => setFrequencyPerHour(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white text-xs focus:outline-none focus:border-cyan-400"
                min="1"
                required
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Emulator Mismatch (0-10)</label>
              <input 
                type="number" 
                value={mismatchScore} 
                onChange={(e) => setMismatchScore(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white text-xs focus:outline-none focus:border-cyan-400"
                min="0"
                max="10"
                required
              />
            </div>
          </div>

          {/* Verification Toggles */}
          <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Security Token Approvals</span>
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2 text-slate-300 text-xs text-left cursor-pointer select-none">
                <input 
                  type="checkbox" 
                  checked={isKnownDevice} 
                  onChange={(e) => setIsKnownDevice(e.target.checked)}
                  className="rounded bg-slate-900 border-slate-800 text-cyan-400 focus:ring-0" 
                />
                Known Hardware ID Token Matching
              </label>

              <label className="flex items-center gap-2 text-slate-300 text-xs text-left cursor-pointer select-none">
                <input 
                  type="checkbox" 
                  checked={isKnownLocation} 
                  onChange={(e) => setIsKnownLocation(e.target.checked)}
                  className="rounded bg-slate-900 border-slate-800 text-cyan-400 focus:ring-0" 
                />
                Frequent GPS Location Bubble
              </label>

              <label className="flex items-center gap-2 text-slate-300 text-xs text-left cursor-pointer select-none">
                <input 
                  type="checkbox" 
                  checked={isKnownIP} 
                  onChange={(e) => setIsKnownIP(e.target.checked)}
                  className="rounded bg-slate-900 border-slate-800 text-cyan-400 focus:ring-0" 
                />
                Secure Carrier BGP Network Node
              </label>
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 font-bold text-slate-950 text-xs shadow-md"
            id="submit-custom-txn-btn"
          >
            Insert Scenario & Analyze
          </button>
        </form>
      ) : (
        /* Scenario Template Listing */
        <div className="p-4 space-y-3 overflow-y-auto max-h-[500px] custom-scrollbar" id="scenario-template-list">
          {MOCK_TRANSACTIONS.map((txn, index) => {
            const isSelected = selectedTransaction?.id === txn.id;
            const badge = getBadgeStyle(txn);

            return (
              <div 
                id={`scenario-card-${txn.id}`}
                key={txn.id}
                onClick={() => onSelectTransaction(txn)}
                className={`group cursor-pointer p-3.5 rounded-xl border text-left transition-all duration-200 ${
                  isSelected 
                    ? 'bg-slate-800/80 border-cyan-400-50 shadow-md shadow-cyan-400/5 ring-1 ring-cyan-500/20' 
                    : 'bg-slate-950/40 border-slate-800/60 hover:bg-slate-800/20 hover:border-slate-800'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-white font-extrabold text-sm font-mono tracking-tight">{txn.id}</span>
                    <span className="text-slate-400 text-xs">•</span>
                    <span className="text-slate-400 text-xs">{txn.userName}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 uppercase tracking-wider ${badge.bg}`}>
                    {badge.icon}
                    {badge.label}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-y-1.5 text-xs">
                  <div className="flex items-center gap-1.5 text-slate-400 text-left">
                    <DollarSign className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                    <span className="font-semibold text-slate-200">₹{txn.amount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400 text-left">
                    <Smartphone className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                    <span className="truncate max-w-[120px]" title={txn.device}>{txn.device}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400 text-left">
                    <MapPin className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                    <span className="truncate max-w-[120px]">{txn.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400 text-left">
                    <Clock className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                    <span className="truncate max-w-[120px]">{txn.type}</span>
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-800/40 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="bg-slate-900 px-1.5 py-0.5 rounded text-[10px] font-mono text-slate-400">{txn.merchant}</span>
                  <span className="text-cyan-400 font-bold tracking-tight opacity-0 group-hover:opacity-100 transition-opacity">Select Scenario &rarr;</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Selector Info Block */}
      <div className="p-4 bg-slate-950/60 border-t border-slate-800 text-xs text-slate-400 text-left">
        💡 <span className="text-slate-200 font-medium">Testing Tip:</span> Toggle between normal checkouts and extreme outliers to watch how the 6 ML models adjust confidence dynamically.
      </div>
    </div>
  );
}
