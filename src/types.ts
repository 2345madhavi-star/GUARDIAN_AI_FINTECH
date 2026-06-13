/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type RiskLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export type Recommendation = 'Approve Transaction' | 'Review Transaction' | 'Block Transaction';

export interface PaytmFeature {
  id: string;
  name: string;
  category: string;
  icon: string;
  isNew?: boolean;
}

export interface Transaction {
  id: string;
  userId: string;
  userName: string;
  userType: 'Standard' | 'Premium' | 'Merchant' | 'New Active';
  type: string; // e.g., 'UPI Payment', 'Scan & Pay', 'Mobile Recharge', 'Bill Payment', 'Wallet Transfer'
  amount: number;
  currency: string;
  merchant: string;
  location: string;
  device: string;
  ipAddress: string;
  timestamp: string;
  frequencyPerHour: number;
  averageWeeklyAmount: number;
  isKnownDevice: boolean;
  isKnownIP: boolean;
  isKnownLocation: boolean;
  mismatchScore: number; // 0 to 10
}

export interface ModelMetrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  rocAuc: number;
  inferenceTimeMs: number; // e.g., 1.2ms
}

export interface MLModel {
  id: string;
  name: string;
  predictionConfidence: number; // 0 to 1
  predictedRisk: RiskLevel;
  metrics: ModelMetrics;
  status: 'optimal' | 'stable' | 'degraded';
  description: string;
}

export interface FeatureImportance {
  featureName: string;
  importanceWeight: number; // 0 to 1
  impactDirection: 'positive' | 'negative'; // positive reduces risk, negative increases risk
  description: string;
}

export interface XAIInsight {
  factor: string;
  scoreEffect: number; // weight of influence
  description: string;
  type: 'danger' | 'shield'; // danger decreases trust, shield increases trust
}

export interface AuditRecord {
  id: string;
  timestamp: string;
  transactionId: string;
  amount: number;
  type: string;
  merchant: string;
  primaryModel: string;
  trustScore: number;
  riskLevel: RiskLevel;
  recommendation: Recommendation;
  decisionBy: string; // e.g., 'Guardian AI Engine v2.1'
  notes: string;
}

export interface AnalysisResult {
  transactionId: string;
  trustScore: number; // 0-100
  riskLevel: RiskLevel;
  recommendation: Recommendation;
  selectedModelId: string;
  featureImportances: FeatureImportance[];
  xaiInsights: XAIInsight[];
  modelOutputs: { [modelId: string]: { risk: RiskLevel; confidence: number } };
  timestamp: string;
}
