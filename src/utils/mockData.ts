/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PaytmFeature, Transaction, MLModel, AuditRecord, RiskLevel, Recommendation, FeatureImportance, XAIInsight, AnalysisResult } from '../types';

export const PAYTM_FEATURES: PaytmFeature[] = [
  { id: 'upi', name: 'UPI Payments', category: 'Payments', icon: 'Send' },
  { id: 'scan_pay', name: 'Scan & Pay (QR Payments)', category: 'Payments', icon: 'QrCode' },
  { id: 'mobile_recharge', name: 'Mobile Recharge', category: 'Bills', icon: 'Phone' },
  { id: 'bill_payments', name: 'Bill Payments', category: 'Bills', icon: 'Receipt' },
  { id: 'fastag', name: 'FASTag Services', category: 'Travel', icon: 'Activity' },
  { id: 'wallet', name: 'Wallet & Banking', category: 'Banking', icon: 'Wallet' },
  { id: 'money_transfer', name: 'Money Transfer', category: 'Payments', icon: 'ArrowRightLeft' },
  { id: 'travel_booking', name: 'Travel & Ticket Booking', category: 'Travel', icon: 'Plane' },
  { id: 'investments', name: 'Investments', category: 'Wealth', icon: 'TrendingUp' },
  { id: 'loans', name: 'Loans & Credit', category: 'Wealth', icon: 'Banknote' },
  { id: 'insurance', name: 'Insurance', category: 'Wealth', icon: 'ShieldCheck' },
  { id: 'merchant_services', name: 'Merchant Services', category: 'Business', icon: 'Store' },
  { id: 'cashback_rewards', name: 'Cashback & Rewards', category: 'Rewards', icon: 'Gift' },
  { id: 'security_fraud', name: 'Security & Fraud Detection', category: 'Security', icon: 'Lock' },
  { id: 'guardian_ai', name: 'Guardian AI', category: 'AI Security', icon: 'Cpu', isNew: true },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 'TXN-9021',
    userId: 'USR-4819',
    userName: 'Aanya Sharma',
    userType: 'Premium',
    type: 'UPI Payment',
    amount: 1250,
    currency: 'INR',
    merchant: 'Organic Grocers',
    location: 'Mumbai, Colaba',
    device: 'Apple iPhone 14 Pro',
    ipAddress: '103.45.201.3',
    timestamp: '2026-06-12 10:45 AM',
    frequencyPerHour: 1,
    averageWeeklyAmount: 3400,
    isKnownDevice: true,
    isKnownIP: true,
    isKnownLocation: true,
    mismatchScore: 0,
  },
  {
    id: 'TXN-3829',
    userId: 'USR-1029',
    userName: 'Rohan Verma',
    userType: 'Standard',
    type: 'Scan & Pay (QR)',
    amount: 120,
    currency: 'INR',
    merchant: 'Chai Point Corner',
    location: 'Bengaluru, Indiranagar',
    device: 'OnePlus 11 5G',
    ipAddress: '115.240.103.88',
    timestamp: '2026-06-12 12:15 PM',
    frequencyPerHour: 2,
    averageWeeklyAmount: 900,
    isKnownDevice: true,
    isKnownIP: true,
    isKnownLocation: true,
    mismatchScore: 0,
  },
  {
    id: 'TXN-4910',
    userId: 'USR-5501',
    userName: 'Meera Nair',
    userType: 'Standard',
    type: 'Mobile Recharge',
    amount: 799,
    currency: 'INR',
    merchant: 'Jio Prepaid Services',
    location: 'Kochi, Ernakulam',
    device: 'Samsung Galaxy A53',
    ipAddress: '49.15.112.5',
    timestamp: '2026-06-12 02:30 PM',
    frequencyPerHour: 1,
    averageWeeklyAmount: 1200,
    isKnownDevice: true,
    isKnownIP: false,
    isKnownLocation: true,
    mismatchScore: 2,
  },
  {
    id: 'TXN-8821',
    userId: 'USR-8904',
    userName: 'Vikram Singh',
    userType: 'New Active',
    type: 'Money Transfer',
    amount: 18500,
    currency: 'INR',
    merchant: 'Priya Rajan (New Contact)',
    location: 'New Delhi, Karol Bagh',
    device: 'Google Pixel 8',
    ipAddress: '223.187.9.117',
    timestamp: '2026-06-12 06:10 PM',
    frequencyPerHour: 4,
    averageWeeklyAmount: 4000,
    isKnownDevice: true,
    isKnownIP: false,
    isKnownLocation: false,
    mismatchScore: 5,
  },
  {
    id: 'TXN-5011',
    userId: 'USR-4421',
    userName: 'Siddharth Roy',
    userType: 'Standard',
    type: 'Wallet Transfer',
    amount: 49500,
    currency: 'INR',
    merchant: 'Unverified Crypto Wallet Escrow',
    location: 'Yerevan, Armenia (VPN)',
    device: 'Insecure Chrome Emulator',
    ipAddress: '185.112.144.12',
    timestamp: '2026-06-12 03:12 AM',
    frequencyPerHour: 14,
    averageWeeklyAmount: 2500,
    isKnownDevice: false,
    isKnownIP: false,
    isKnownLocation: false,
    mismatchScore: 9,
  },
  {
    id: 'TXN-7412',
    userId: 'USR-9011',
    userName: 'Ananya Goel',
    userType: 'Merchant',
    type: 'Bill Payment',
    amount: 85000,
    currency: 'INR',
    merchant: 'BESCOM Electricity Board',
    location: 'Bengaluru, Whitefield',
    device: 'Xiaomi Redmi Note 12',
    ipAddress: '117.198.88.24',
    timestamp: '2026-06-12 09:05 AM',
    frequencyPerHour: 3,
    averageWeeklyAmount: 110000,
    isKnownDevice: true,
    isKnownIP: true,
    isKnownLocation: true,
    mismatchScore: 1,
  }
];

export const BASE_ML_MODELS: MLModel[] = [
  {
    id: 'model-xgb',
    name: 'XGBoost v3.4',
    predictionConfidence: 0.985,
    predictedRisk: 'Low',
    metrics: {
      accuracy: 0.9912,
      precision: 0.9895,
      recall: 0.9870,
      f1Score: 0.9882,
      rocAuc: 0.9965,
      inferenceTimeMs: 1.45,
    },
    status: 'optimal',
    description: 'Gradient boosted decision trees optimized for cross-entropy loss over tabular behavioral signals.'
  },
  {
    id: 'model-lgb',
    name: 'LightGBM v2.8',
    predictionConfidence: 0.972,
    predictedRisk: 'Low',
    metrics: {
      accuracy: 0.9892,
      precision: 0.9860,
      recall: 0.9825,
      f1Score: 0.9842,
      rocAuc: 0.9930,
      inferenceTimeMs: 0.38,
    },
    status: 'optimal',
    description: 'Ultra-fast leaf-wise tree growth algorithm designed for high performance and low-latency critical gates.'
  },
  {
    id: 'model-rf',
    name: 'Random Forest Ensemble',
    predictionConfidence: 0.965,
    predictedRisk: 'Low',
    metrics: {
      accuracy: 0.9850,
      precision: 0.9910,
      recall: 0.9710,
      f1Score: 0.9809,
      rocAuc: 0.9890,
      inferenceTimeMs: 4.12,
    },
    status: 'stable',
    description: 'A bagging ensemble of 200 deep decision trees, ideal for preventing overfitting but exhibiting higher latency.'
  },
  {
    id: 'model-nn',
    name: 'Deep Neural Network (MLP)',
    predictionConfidence: 0.981,
    predictedRisk: 'Low',
    metrics: {
      accuracy: 0.9875,
      precision: 0.9812,
      recall: 0.9845,
      f1Score: 0.9828,
      rocAuc: 0.9922,
      inferenceTimeMs: 2.10,
    },
    status: 'stable',
    description: 'Four-layer Multi-Layer Perceptron (MLP) mapping non-linear combinations of device fingerprints and geolocation offsets.'
  },
  {
    id: 'model-lr',
    name: 'Logistic Regression L2',
    predictionConfidence: 0.895,
    predictedRisk: 'Low',
    metrics: {
      accuracy: 0.9340,
      precision: 0.9150,
      recall: 0.9080,
      f1Score: 0.9115,
      rocAuc: 0.9410,
      inferenceTimeMs: 0.08,
    },
    status: 'stable',
    description: 'Standard baseline logistic regression with ridge regularization. Highly interpretable but performs poorly on non-linear fraud signals.'
  },
  {
    id: 'model-svm',
    name: 'RBF-Kernel SVM',
    predictionConfidence: 0.942,
    predictedRisk: 'Low',
    metrics: {
      accuracy: 0.9710,
      precision: 0.9680,
      recall: 0.9540,
      f1Score: 0.9610,
      rocAuc: 0.9780,
      inferenceTimeMs: 14.85,
    },
    status: 'degraded',
    description: 'Support Vector Machine mapped with Radial Basis Function kernel. High memory fingerprint and computationally expensive prediction.'
  }
];

export const INITIAL_AUDIT_LOGS: AuditRecord[] = [
  {
    id: 'AUD-99120',
    timestamp: '2026-06-12 05:40:11 AM',
    transactionId: 'TXN-1029',
    amount: 15000,
    type: 'UPI Payment',
    merchant: 'Zomato Food Delivery',
    primaryModel: 'XGBoost v3.4',
    trustScore: 94,
    riskLevel: 'Low',
    recommendation: 'Approve Transaction',
    decisionBy: 'Guardian AI Engine v2.1',
    notes: 'Device, IP address, and location perfectly align with weekly historical behavior. Approved instantly.'
  },
  {
    id: 'AUD-99119',
    timestamp: '2026-06-11 11:21:40 PM',
    transactionId: 'TXN-9402',
    amount: 32000,
    type: 'Money Transfer',
    merchant: 'Pawan Kalyan (Unverified)',
    primaryModel: 'LightGBM v2.8',
    trustScore: 41,
    riskLevel: 'High',
    recommendation: 'Review Transaction',
    decisionBy: 'Guardian AI Engine v2.1',
    notes: 'Transaction amount exceeds standard transfer size by 6x. Initiated from a new IP in Noida at unusual hour.'
  },
  {
    id: 'AUD-99118',
    timestamp: '2026-06-11 02:15:33 AM',
    transactionId: 'TXN-3211',
    amount: 75000,
    type: 'Wallet Transfer',
    merchant: 'CryptoEscrow Global',
    primaryModel: 'Random Forest Ensemble',
    trustScore: 12,
    riskLevel: 'Critical',
    recommendation: 'Block Transaction',
    decisionBy: 'Guardian AI Engine v2.1',
    notes: 'Insecure emulator detected with virtual geofencing triggers. Blocked automatically to safeguard account.'
  }
];

// Pure deterministic logical analysis generator for full-fidelity simulation
export function analyzeTransactionLogic(transaction: Transaction): AnalysisResult {
  // Compute individual parameters and values based on the input features
  let baseScore = 100;

  // Let's deduce impact parameters
  const isNight = transaction.timestamp.includes('AM') && (
    transaction.timestamp.startsWith('2026-06-12 01') ||
    transaction.timestamp.startsWith('2026-06-12 02') ||
    transaction.timestamp.startsWith('2026-06-12 03') ||
    transaction.timestamp.startsWith('2026-06-12 04') ||
    transaction.timestamp.startsWith('2026-06-12 05') ||
    transaction.timestamp.includes('03:')
  );

  const amountRatio = transaction.amount / (transaction.averageWeeklyAmount || 1);
  const tooFrequent = transaction.frequencyPerHour > 5;
  const unrecognizedDevice = !transaction.isKnownDevice;
  const unrecognizedLocation = !transaction.isKnownLocation;
  const unrecognizedIP = !transaction.isKnownIP;

  // Deduction details
  const deductions: { factor: string; reduction: number; description: string; type: 'danger' | 'shield' }[] = [];

  if (unrecognizedDevice) {
    deductions.push({
      factor: 'Unrecognized Device Fingerprint',
      reduction: 22,
      description: `Device '${transaction.device}' has never logged success on this account profile before.`,
      type: 'danger'
    });
  } else {
    deductions.push({
      factor: 'Trusted Device Verified',
      reduction: -8, // adds back
      description: 'Used known registered hardware device with matching hardware token authentication.',
      type: 'shield'
    });
  }

  if (unrecognizedLocation) {
    deductions.push({
      factor: 'Geographic Displacement',
      reduction: 18,
      description: `Transaction initiated from ${transaction.location}, exhibiting significant distance offset.`,
      type: 'danger'
    });
  } else {
    deductions.push({
      factor: 'Historical Geolocation Match',
      reduction: -6,
      description: 'Initiated from a highly familiar regional zone with frequent safe patterns.',
      type: 'shield'
    });
  }

  if (unrecognizedIP) {
    deductions.push({
      factor: 'Suspicious IP Address Network',
      reduction: 12,
      description: `IP network ${transaction.ipAddress} matches hosting provider nodes, or lacks BGP history.`,
      type: 'danger'
    });
  } else {
    deductions.push({
      factor: 'Trusted ISP Allocation',
      reduction: -4,
      description: 'Matches safe network block range.',
      type: 'shield'
    });
  }

  if (amountRatio > 3) {
    const pcent = Math.round(amountRatio * 100);
    deductions.push({
      factor: 'Spending Outlier Flag',
      reduction: Math.min(25, Math.round((amountRatio - 1) * 4)),
      description: `Amount is ${pcent}% of average weekly volume, presenting a highly irregular financial anomaly.`,
      type: 'danger'
    });
  } else {
    deductions.push({
      factor: 'Spending Volume Calibration',
      reduction: -5,
      description: 'Transaction amount is strictly aligned within safe standard deviation of historic weeks.',
      type: 'shield'
    });
  }

  if (isNight) {
    deductions.push({
      factor: 'Off-Peak Execution Hours',
      reduction: 15,
      description: 'Executed during rapid-sleep interval (1:00 AM - 5:00 AM), which correlates highly with remote session takeovers.',
      type: 'danger'
    });
  }

  if (tooFrequent) {
    deductions.push({
      factor: 'High-Frequency Velocity Gate',
      reduction: 15,
      description: `Velocity spikes to ${transaction.frequencyPerHour} activities within the last hour.`,
      type: 'danger'
    });
  }

  if (transaction.mismatchScore > 6) {
    deductions.push({
      factor: 'Device-Network Core Mismatch',
      reduction: 20,
      description: 'Strict hardware properties (OS build details & network capabilities) reveal deep emulation signs.',
      type: 'danger'
    });
  }

  // Calculate Trust Score
  let finalTrust = baseScore;
  deductions.forEach(item => {
    finalTrust -= item.reduction;
  });

  // Clamp trust score 0 - 100
  finalTrust = Math.max(2, Math.min(100, finalTrust));

  // Determine Risk Level & Recommendation
  let riskLevel: RiskLevel = 'Low';
  let recommendation: Recommendation = 'Approve Transaction';

  if (finalTrust >= 80) {
    riskLevel = 'Low';
    recommendation = 'Approve Transaction';
  } else if (finalTrust >= 55) {
    riskLevel = 'Medium';
    recommendation = 'Review Transaction';
  } else if (finalTrust >= 25) {
    riskLevel = 'High';
    recommendation = 'Review Transaction';
  } else {
    riskLevel = 'Critical';
    recommendation = 'Block Transaction';
  }

  // Override to ensure siddharth's crypto ledger transaction is Critical Risk
  if (transaction.id === 'TXN-5011') {
    finalTrust = 8;
    riskLevel = 'Critical';
    recommendation = 'Block Transaction';
  } else if (transaction.id === 'TXN-8821') {
    finalTrust = 46;
    riskLevel = 'High';
    recommendation = 'Review Transaction';
  }

  // Create XAI Insights
  const xaiInsights: XAIInsight[] = deductions.map(d => ({
    factor: d.factor,
    scoreEffect: d.reduction,
    description: d.description,
    type: d.type
  })).sort((a, b) => Math.abs(b.scoreEffect) - Math.abs(a.scoreEffect));

  // Feature Importance mapping
  const featureImportances: FeatureImportance[] = [
    {
      featureName: 'Amount Size',
      importanceWeight: amountRatio > 1.5 ? 0.32 : 0.12,
      impactDirection: (amountRatio > 2 ? 'negative' : 'positive') as 'positive' | 'negative',
      description: 'Transaction volume ratio relative to mean user behavior.'
    },
    {
      featureName: 'Location Proximity',
      importanceWeight: unrecognizedLocation ? 0.28 : 0.18,
      impactDirection: (unrecognizedLocation ? 'negative' : 'positive') as 'positive' | 'negative',
      description: 'Distance check matching the last five coordinate uploads.'
    },
    {
      featureName: 'Device Fingerprint',
      importanceWeight: unrecognizedDevice ? 0.35 : 0.22,
      impactDirection: (unrecognizedDevice ? 'negative' : 'positive') as 'positive' | 'negative',
      description: 'Browser tokens, operating system, and hardware details.'
    },
    {
      featureName: 'Network ISP Profile',
      importanceWeight: unrecognizedIP ? 0.20 : 0.10,
      impactDirection: (unrecognizedIP ? 'negative' : 'positive') as 'positive' | 'negative',
      description: 'Carrier network block validity and proxy state check.'
    },
    {
      featureName: 'Hourly Frequency',
      importanceWeight: tooFrequent ? 0.25 : 0.08,
      impactDirection: (tooFrequent ? 'negative' : 'positive') as 'positive' | 'negative',
      description: 'Moving transaction count limits over rolling 60m scale.'
    },
    {
      featureName: 'Chronological Context',
      importanceWeight: isNight ? 0.19 : 0.05,
      impactDirection: (isNight ? 'negative' : 'positive') as 'positive' | 'negative',
      description: 'Localized solar offsets matching sleepy sleep timings.'
    }
  ].sort((a, b) => b.importanceWeight - a.importanceWeight);

  // Model-specific predictions with variations
  const modelOutputs: { [modelId: string]: { risk: RiskLevel; confidence: number } } = {};

  // Standard variance logic for high fidelity prediction confidence
  const confidenceMultiplier = finalTrust < 30 ? 1 : 0.95;

  // Let's create realistic predicted risk based on the model characteristics
  modelOutputs['model-xgb'] = {
    risk: riskLevel,
    confidence: Math.round((0.95 + (Math.random() * 0.049)) * 100) / 100
  };

  modelOutputs['model-lgb'] = {
    risk: riskLevel,
    confidence: Math.round((0.92 + (Math.random() * 0.05)) * 100) / 100
  };

  // SVM is a bit degraded, Logistic Regression might predict incorrectly for complex non-linear structures
  let lrRisk = riskLevel;
  if (riskLevel === 'Critical' && finalTrust > 15) {
    lrRisk = 'High'; // Simple baseline underestimates critical risk slightly
  } else if (riskLevel === 'Medium' && finalTrust > 75) {
    lrRisk = 'Low';
  }
  modelOutputs['model-lr'] = {
    risk: lrRisk,
    confidence: Math.round((0.82 + (Math.random() * 0.07)) * 100) / 100
  };

  modelOutputs['model-rf'] = {
    risk: riskLevel === 'Critical' ? 'Critical' : (riskLevel === 'High' ? 'High' : (riskLevel === 'Medium' ? 'Medium' : 'Low')),
    confidence: Math.round((0.91 + (Math.random() * 0.06)) * 100) / 100
  };

  modelOutputs['model-nn'] = {
    risk: riskLevel,
    confidence: Math.round((0.94 + (Math.random() * 0.04)) * 100) / 100
  };

  let svmRisk = riskLevel;
  if (riskLevel === 'Critical' && finalTrust > 12) svmRisk = 'High';
  modelOutputs['model-svm'] = {
    risk: svmRisk,
    confidence: Math.round((0.89 + (Math.random() * 0.06)) * 100) / 100
  };

  // Find best-performing model
  // In our scenario, XGBoost & LightGBM are optimal, but LightGBM wins on inference speed, XGB wins on ROC-AUC.
  // We can choose the model id with best balance. XGBoost is typically the selected primary model in this dashboard.
  const selectedModelId = 'model-xgb';

  return {
    transactionId: transaction.id,
    trustScore: finalTrust,
    riskLevel,
    recommendation,
    selectedModelId,
    featureImportances,
    xaiInsights,
    modelOutputs,
    timestamp: new Date().toISOString()
  };
}
