'use client';

import { useState } from 'react';
import { AppShell } from './AppShell';
import { WalletConnectButton } from './WalletConnectButton';
import { BalanceCard } from './BalanceCard';
import { RewardCard } from './RewardCard';
import { TransactionButton } from './TransactionButton';
import { FeatureHighlights } from './FeatureHighlights';
import { NavigationTabs } from './NavigationTabs';
import { MOCK_USER_DATA } from '@/lib/constants';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState('home');
  const [isConnected, setIsConnected] = useState(false);

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">GHO tokens</h1>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-sm text-muted-foreground">Connected</span>
            </div>
          </div>
          <WalletConnectButton 
            isConnected={isConnected}
            onConnect={() => setIsConnected(true)}
          />
        </div>

        {/* Navigation Tabs */}
        <NavigationTabs activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Main Content */}
        {activeTab === 'home' && (
          <div className="space-y-6">
            {/* Balance and Rewards */}
            <div className="grid grid-cols-2 gap-4">
              <BalanceCard
                title="Balance"
                amount={MOCK_USER_DATA.ghoBalance}
                subtitle="GHO 0.5 Saved"
              />
              <RewardCard
                title="Reward"
                amount={MOCK_USER_DATA.rewardBalance}
                isActive={true}
              />
            </div>

            {/* Earned Rewards */}
            <div className="bg-card rounded-xl p-4 card-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Earned from Games</span>
                <span className="text-sm text-muted-foreground">Spend</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-black">$</span>
                  </div>
                  <span className="text-xl font-bold">${MOCK_USER_DATA.totalEarned}</span>
                </div>
                <span className="text-sm text-muted-foreground">Spend</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2 mt-3">
                <div className="bg-yellow-400 h-2 rounded-full w-3/4"></div>
              </div>
            </div>

            {/* Referrals */}
            <div className="bg-card rounded-xl p-4 card-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm text-muted-foreground">Referrals</span>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-6 h-6 bg-green-400 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold text-black">R</span>
                    </div>
                    <span className="text-xl font-bold">{MOCK_USER_DATA.referralCount.toLocaleString()}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-sm text-muted-foreground">Risk Profile</span>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-6 h-6 bg-purple-400 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold text-white">P</span>
                    </div>
                    <span className="text-xl font-bold">2.45 %</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Spend Button */}
            <TransactionButton
              variant="primary"
              onClick={() => console.log('Spend with GHO')}
            >
              Spend with GHO
            </TransactionButton>
          </div>
        )}

        {activeTab === 'rewards' && (
          <div className="space-y-6">
            <FeatureHighlights />
            <div className="text-center py-8">
              <p className="text-muted-foreground">Rewards features coming soon...</p>
            </div>
          </div>
        )}

        {activeTab === 'transactions' && (
          <div className="space-y-6">
            <div className="text-center py-8">
              <p className="text-muted-foreground">Transaction history coming soon...</p>
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="space-y-6">
            <div className="text-center py-8">
              <p className="text-muted-foreground">Profile settings coming soon...</p>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
