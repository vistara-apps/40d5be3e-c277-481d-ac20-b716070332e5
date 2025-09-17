export const COLLATERAL_OPTIONS = [
  {
    symbol: 'ETH',
    name: 'Ethereum',
    address: '0x0000000000000000000000000000000000000000',
    ltv: 0.8,
    liquidationThreshold: 0.825,
    balance: 2.5,
    price: 2400,
  },
  {
    symbol: 'WBTC',
    name: 'Wrapped Bitcoin',
    address: '0x0000000000000000000000000000000000000001',
    ltv: 0.7,
    liquidationThreshold: 0.75,
    balance: 0.1,
    price: 45000,
  },
  {
    symbol: 'USDC',
    name: 'USD Coin',
    address: '0x0000000000000000000000000000000000000002',
    ltv: 0.85,
    liquidationThreshold: 0.875,
    balance: 5000,
    price: 1,
  },
];

export const MOCK_USER_DATA = {
  ghoBalance: 1885.55,
  rewardBalance: 17.3,
  totalEarned: 34.05,
  referralCount: 168250,
  healthFactor: 2.45,
  totalBorrowed: 1500,
  totalCollateral: 6000,
};

export const NAVIGATION_ITEMS = [
  { id: 'home', label: 'Home', icon: 'Home' },
  { id: 'rewards', label: 'GHO Rewards', icon: 'Gift' },
  { id: 'transactions', label: 'Transactions', icon: 'History' },
  { id: 'profile', label: 'Profile', icon: 'User' },
];

export const FEATURE_HIGHLIGHTS = [
  {
    icon: 'Zap',
    title: 'Gas Optimization and GHO',
    description: 'First range liquidation move of on the economical before',
    color: 'text-purple-400',
  },
  {
    icon: 'Users',
    title: 'Referral and Pr Scoring Program',
    description: 'Premises lead or an at opportunity.',
    color: 'text-orange-400',
  },
];
