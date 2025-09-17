export interface User {
  userId: string;
  walletAddress: string;
  onboardingStatus: 'pending' | 'completed' | 'in-progress';
  referralCode: string;
  rewardBalance: number;
}

export interface Transaction {
  transactionId: string;
  userId: string;
  type: 'borrow' | 'repay' | 'spend' | 'reward';
  amount: number;
  collateralUsed?: string;
  status: 'pending' | 'completed' | 'failed';
  timestamp: number;
  gasUsed?: number;
}

export interface Referral {
  referralId: string;
  referrerUserId: string;
  referredUserId: string;
  status: 'pending' | 'completed';
  timestamp: number;
}

export interface Merchant {
  merchantId: string;
  name: string;
  category: string;
  integrationStatus: 'active' | 'inactive';
}

export interface CollateralOption {
  symbol: string;
  name: string;
  address: string;
  ltv: number;
  liquidationThreshold: number;
  balance: number;
  price: number;
}

export interface BorrowSimulation {
  collateralAmount: number;
  collateralSymbol: string;
  borrowAmount: number;
  healthFactor: number;
  liquidationPrice: number;
  interestRate: number;
}
