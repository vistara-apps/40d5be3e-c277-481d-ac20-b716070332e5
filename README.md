# GHO Navigator

Your effortless guide to GHO borrowing, spending, and rewards.

## Features

- **Guided Wallet & Collateral Setup**: AI-driven process to connect wallets and select suitable collateral
- **Risk Management & Education**: Proactive liquidation alerts and real-time health factor monitoring
- **Merchant Integration & Spend Tracking**: Facilitate GHO payments and track spending habits
- **Referral & Rewards Distribution**: Seamless system for user referrals and reward earning
- **Simulated Borrowing**: Safe environment to experiment with borrowing strategies
- **Gas Optimization**: Intelligent transaction bundling and gas fee optimization

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (Coinbase L2)
- **Wallet Integration**: MiniKit + OnchainKit
- **Styling**: Tailwind CSS with custom design system
- **TypeScript**: Full type safety throughout

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   Copy `.env.local` and add your API keys:
   ```bash
   NEXT_PUBLIC_MINIKIT_API_KEY=your_minikit_api_key_here
   NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_onchainkit_api_key_here
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Architecture

### Core Components

- **AppShell**: Main layout wrapper with gradient background
- **Dashboard**: Primary interface with tabbed navigation
- **WalletConnectButton**: Handles wallet connection states
- **BalanceCard/RewardCard**: Display user balances and rewards
- **CollateralSelector**: Interface for choosing collateral options
- **TransactionButton**: Styled buttons for different transaction types

### Data Models

- **User**: Wallet address, onboarding status, referral code, rewards
- **Transaction**: Borrow/repay/spend records with gas tracking
- **Referral**: User referral relationships and status
- **Merchant**: Integrated payment partners

### Design System

- **Colors**: Dark theme with blue accent (#3B82F6)
- **Typography**: Inter font with semantic sizing
- **Components**: Modular with variant support
- **Motion**: Smooth transitions with cubic-bezier easing

## Base Mini App Integration

This app is built as a Base Mini App with:

- **MiniKitProvider**: Handles wallet connections and Base chain integration
- **OnchainKit**: Provides identity and transaction components
- **Frame Actions**: Connect wallet, simulate borrowing, execute transactions
- **Notifications**: Liquidation alerts, reward notifications, transaction confirmations

## Development

### File Structure

```
app/
├── layout.tsx          # Root layout with providers
├── page.tsx           # Main dashboard page
├── providers.tsx      # MiniKit + OnchainKit setup
└── globals.css        # Tailwind + custom styles

components/
├── Dashboard.tsx      # Main dashboard component
├── AppShell.tsx       # Layout wrapper
├── WalletConnectButton.tsx
├── BalanceCard.tsx
├── RewardCard.tsx
├── TransactionButton.tsx
├── NavigationTabs.tsx
├── FeatureHighlights.tsx
├── AlertBanner.tsx
└── CollateralSelector.tsx

lib/
├── types.ts           # TypeScript interfaces
├── utils.ts           # Utility functions
└── constants.ts       # App constants
```

### Key Features Implementation

1. **Wallet Connection**: Uses MiniKit for seamless Base wallet integration
2. **Balance Display**: Real-time GHO balance and reward tracking
3. **Navigation**: Tab-based interface for different app sections
4. **Responsive Design**: Mobile-first with Tailwind CSS
5. **Error Handling**: Comprehensive error boundaries and loading states

## Deployment

The app is configured for deployment on Vercel or similar platforms:

1. **Build the app**:
   ```bash
   npm run build
   ```

2. **Deploy**:
   - Connect your repository to Vercel
   - Add environment variables in the dashboard
   - Deploy automatically on push to main

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details
