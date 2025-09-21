import React, { useState } from 'react';
import { Calendar, Clock, Target, Lock, CheckCircle } from 'lucide-react';
import { ActionCard } from './ActionCard';
import { LogButton } from './LogButton';

export const HealthPlans = ({ activePlans, isPremium, onUnlockPremium }) => {
  const [selectedPlan, setSelectedPlan] = useState(null);

  const availablePlans = [
    {
      id: 'hydration-boost',
      name: 'Hydration Boost',
      description: '3-day plan to improve your daily water intake',
      duration: 3,
      category: 'Hydration',
      isPremium: false,
      tasks: [
        'Drink 8 glasses of water daily',
        'Track your water intake every 2 hours',
        'Add lemon to your morning water'
      ]
    },
    {
      id: 'mindful-morning',
      name: 'Mindful Morning',
      description: '7-day plan to start your day with intention',
      duration: 7,
      category: 'Mindfulness',
      isPremium: true,
      tasks: [
        '5-minute morning meditation',
        'Write 3 gratitude points',
        'Set daily intention',
        'No phone for first 30 minutes'
      ]
    },
    {
      id: 'step-challenge',
      name: 'Step Challenge',
      description: '5-day plan to boost your daily activity',
      duration: 5,
      category: 'Activity',
      isPremium: true,
      tasks: [
        'Reach 10,000 steps daily',
        'Take stairs instead of elevator',
        '10-minute walk after each meal',
        'Park farther away'
      ]
    }
  ];

  const PlanCard = ({ plan, isActive = false }) => {
    const canAccess = !plan.isPremium || isPremium;
    
    return (
      <ActionCard 
        className={`relative ${isActive ? 'border-primary' : ''}`}
        onClick={() => canAccess && setSelectedPlan(plan)}
      >
        {plan.isPremium && !isPremium && (
          <div className="absolute top-2 right-2">
            <Lock className="text-muted" size={16} />
          </div>
        )}
        
        <div className="space-y-3">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-semibold text-text">{plan.name}</h3>
              <p className="text-sm text-muted">{plan.description}</p>
            </div>
            <div className="text-right text-sm">
              <div className="flex items-center text-muted">
                <Calendar size={14} className="mr-1" />
                {plan.duration}d
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="inline-block bg-primary/10 text-primary text-xs px-2 py-1 rounded">
              {plan.category}
            </span>
            
            {!canAccess ? (
              <LogButton onClick={onUnlockPremium}>
                Unlock Premium
              </LogButton>
            ) : isActive ? (
              <span className="flex items-center text-green-600 text-sm">
                <CheckCircle size={16} className="mr-1" />
                Active
              </span>
            ) : (
              <LogButton variant="default">
                Start Plan
              </LogButton>
            )}
          </div>
        </div>
      </ActionCard>
    );
  };

  const PlanDetails = ({ plan }) => {
    if (!plan) return null;
    
    return (
      <ActionCard className="mt-4">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-text">{plan.name}</h3>
            <button
              onClick={() => setSelectedPlan(null)}
              className="text-muted hover:text-text transition-colors"
            >
              ×
            </button>
          </div>
          
          <p className="text-muted">{plan.description}</p>
          
          <div className="space-y-2">
            <h4 className="font-medium text-text">Daily Tasks:</h4>
            <ul className="space-y-1">
              {plan.tasks.map((task, index) => (
                <li key={index} className="flex items-center text-sm">
                  <Target size={14} className="mr-2 text-primary" />
                  {task}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="flex space-x-3">
            <LogButton variant="default" className="flex-1">
              Start {plan.duration}-Day Plan
            </LogButton>
            <button
              onClick={() => setSelectedPlan(null)}
              className="px-4 py-2 text-muted hover:text-text transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </ActionCard>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-text">Health Plans</h2>
        {!isPremium && (
          <LogButton onClick={onUnlockPremium}>
            Unlock Premium
          </LogButton>
        )}
      </div>
      
      {activePlans.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-semibold text-text">Active Plans</h3>
          {activePlans.map(plan => (
            <PlanCard key={plan.id} plan={plan} isActive />
          ))}
        </div>
      )}
      
      <div className="space-y-3">
        <h3 className="font-semibold text-text">Available Plans</h3>
        {availablePlans.map(plan => (
          <PlanCard key={plan.id} plan={plan} />
        ))}
      </div>
      
      <PlanDetails plan={selectedPlan} />
      
      {!isPremium && (
        <ActionCard className="bg-gradient-to-r from-accent/10 to-primary/10 border border-accent/20">
          <div className="text-center space-y-3">
            <div className="flex justify-center">
              <div className="p-2 bg-accent/20 rounded-full">
                <Target className="text-accent" size={24} />
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-text">Unlock Premium Plans</h3>
              <p className="text-sm text-muted">
                Get access to personalized health plans and advanced tracking
              </p>
            </div>
            <LogButton onClick={onUnlockPremium}>
              Upgrade for $2.99
            </LogButton>
          </div>
        </ActionCard>
      )}
    </div>
  );
};