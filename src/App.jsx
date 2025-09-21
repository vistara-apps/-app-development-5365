import React, { useState, useEffect } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Droplets, Footprints, Heart, Star, Target, Calendar, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';
import { FrameContainer } from './components/FrameContainer';
import { DailyTipCard } from './components/DailyTipCard';
import { ActionCard } from './components/ActionCard';
import { LogButton } from './components/LogButton';
import { MetricTracker } from './components/MetricTracker';
import { HealthPlans } from './components/HealthPlans';
import { useHealthData } from './hooks/useHealthData';
import { usePaymentContext } from './hooks/usePaymentContext';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [isPremium, setIsPremium] = useState(false);
  
  const {
    dailyTips,
    healthLogs,
    activePlans,
    logMetric,
    getCurrentTip,
    getTodayStats,
    getWeeklyProgress
  } = useHealthData();
  
  const { createSession } = usePaymentContext();
  
  const currentTip = getCurrentTip();
  const todayStats = getTodayStats();
  const weeklyProgress = getWeeklyProgress();

  const handlePremiumUnlock = async () => {
    try {
      await createSession();
      setIsPremium(true);
      setShowPremiumModal(false);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const handleQuickLog = (metricType, value = 1) => {
    logMetric(metricType, value);
  };

  const Navigation = () => (
    <div className="flex justify-center mb-6">
      <div className="flex bg-surface rounded-lg p-1 shadow-card">
        {[
          { id: 'dashboard', label: 'Home', icon: Heart },
          { id: 'tracking', label: 'Track', icon: TrendingUp },
          { id: 'plans', label: 'Plans', icon: Target }
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
              activeTab === id
                ? 'bg-primary text-white'
                : 'text-muted hover:text-text hover:bg-gray-100'
            }`}
          >
            <Icon size={16} />
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );

  const DashboardView = () => (
    <div className="space-y-6 animate-fade-in">
      <DailyTipCard tip={currentTip} />
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ActionCard className="text-center">
          <div className="flex flex-col items-center space-y-2">
            <Droplets className="text-blue-500" size={24} />
            <span className="text-2xl font-bold">{todayStats.water}</span>
            <span className="text-sm text-muted">Glasses today</span>
            <LogButton
              variant="water"
              onClick={() => handleQuickLog('water')}
            >
              Add Water
            </LogButton>
          </div>
        </ActionCard>
        
        <ActionCard className="text-center">
          <div className="flex flex-col items-center space-y-2">
            <Footprints className="text-green-500" size={24} />
            <span className="text-2xl font-bold">{todayStats.steps}</span>
            <span className="text-sm text-muted">Steps today</span>
            <LogButton
              variant="steps"
              onClick={() => handleQuickLog('steps', 1000)}
            >
              Add 1K Steps
            </LogButton>
          </div>
        </ActionCard>
        
        <ActionCard className="text-center">
          <div className="flex flex-col items-center space-y-2">
            <Heart className="text-purple-500" size={24} />
            <span className="text-2xl font-bold">{todayStats.mood}/5</span>
            <span className="text-sm text-muted">Mood rating</span>
            <LogButton
              variant="mood"
              onClick={() => handleQuickLog('mood', 5)}
            >
              Good Mood
            </LogButton>
          </div>
        </ActionCard>
      </div>

      <ActionCard>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-text">Weekly Progress</h3>
            <p className="text-sm text-muted">You're doing great this week!</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">{weeklyProgress}%</div>
            <div className="text-sm text-muted">Complete</div>
          </div>
        </div>
      </ActionCard>
    </div>
  );

  const TrackingView = () => (
    <div className="animate-fade-in">
      <MetricTracker
        logs={healthLogs}
        onLogMetric={logMetric}
        todayStats={todayStats}
      />
    </div>
  );

  const PlansView = () => (
    <div className="animate-fade-in">
      <HealthPlans
        activePlans={activePlans}
        isPremium={isPremium}
        onUnlockPremium={() => setShowPremiumModal(true)}
      />
    </div>
  );

  const PremiumModal = () => {
    if (!showPremiumModal) return null;
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-surface rounded-lg p-6 max-w-sm w-full">
          <div className="text-center">
            <Star className="mx-auto text-accent mb-4" size={48} />
            <h3 className="text-xl font-bold mb-2">Unlock Premium Plans</h3>
            <p className="text-muted mb-4">
              Get access to personalized health plans and advanced tracking features.
            </p>
            <div className="text-2xl font-bold text-primary mb-4">$2.99</div>
            <div className="space-y-2">
              <button
                onClick={handlePremiumUnlock}
                className="w-full bg-primary text-white py-2 px-4 rounded-md font-medium hover:bg-primary/90 transition-colors"
              >
                Unlock with Wallet
              </button>
              <button
                onClick={() => setShowPremiumModal(false)}
                className="w-full text-muted py-2 px-4 rounded-md font-medium hover:bg-gray-100 transition-colors"
              >
                Maybe Later
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <FrameContainer>
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-text">HealthWise</h1>
            <p className="text-sm text-muted">
              {format(new Date(), 'EEEE, MMMM d')}
            </p>
          </div>
          <ConnectButton />
        </div>

        {/* Navigation */}
        <Navigation />

        {/* Content */}
        {activeTab === 'dashboard' && <DashboardView />}
        {activeTab === 'tracking' && <TrackingView />}
        {activeTab === 'plans' && <PlansView />}

        {/* Premium Modal */}
        <PremiumModal />
      </div>
    </FrameContainer>
  );
}

export default App;