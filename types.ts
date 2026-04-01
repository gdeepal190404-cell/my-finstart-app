export type View = 
  | 'onboarding' 
  | 'risk-quiz' 
  | 'result' 
  | 'dashboard' 
  | 'learning' 
  | 'investment-detail' 
  | 'fomo-warning' 
  | 'virtual-portfolio' 
  | 'profile' 
  | 'pro-detail';

export interface UserState {
  name: string;
  riskProfile: 'Safe' | 'Moderate' | 'Aggressive' | null;
  currentStep: number;
  totalSteps: number;
  isPro: boolean;
  simpleMode: boolean;
  streak: number;
}
