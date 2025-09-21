import React, { useState } from 'react';
import { Plus, Minus, Droplets, Footprints, Heart } from 'lucide-react';
import { ActionCard } from './ActionCard';
import { LogButton } from './LogButton';

export const MetricTracker = ({ logs, onLogMetric, todayStats }) => {
  const [customValues, setCustomValues] = useState({
    water: 1,
    steps: 1000,
    mood: 3
  });

  const metrics = [
    {
      id: 'water',
      name: 'Water Intake',
      icon: Droplets,
      unit: 'glasses',
      color: 'blue',
      current: todayStats.water,
      target: 8
    },
    {
      id: 'steps',
      name: 'Steps',
      icon: Footprints,
      unit: 'steps',
      color: 'green',
      current: todayStats.steps,
      target: 10000
    },
    {
      id: 'mood',
      name: 'Mood Rating',
      icon: Heart,
      unit: '/5',
      color: 'purple',
      current: todayStats.mood,
      target: 5
    }
  ];

  const handleIncrement = (metricId) => {
    setCustomValues(prev => ({
      ...prev,
      [metricId]: prev[metricId] + (metricId === 'steps' ? 500 : 1)
    }));
  };

  const handleDecrement = (metricId) => {
    setCustomValues(prev => ({
      ...prev,
      [metricId]: Math.max(metricId === 'mood' ? 1 : 0, prev[metricId] - (metricId === 'steps' ? 500 : 1))
    }));
  };

  const handleLog = (metricId) => {
    onLogMetric(metricId, customValues[metricId]);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-text mb-4">Track Your Health</h2>
      
      {metrics.map((metric) => {
        const Icon = metric.icon;
        const progress = (metric.current / metric.target) * 100;
        
        return (
          <ActionCard key={metric.id}>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Icon className={`text-${metric.color}-500`} size={24} />
                  <div>
                    <h3 className="font-semibold text-text">{metric.name}</h3>
                    <p className="text-sm text-muted">
                      {metric.current} / {metric.target} {metric.unit}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-primary">
                    {Math.round(progress)}%
                  </div>
                </div>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`bg-${metric.color}-500 h-2 rounded-full transition-all duration-300`}
                  style={{ width: `${Math.min(progress, 100)}%` }}
                ></div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleDecrement(metric.id)}
                    className="p-1 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="min-w-[3rem] text-center font-medium">
                    {customValues[metric.id]}
                  </span>
                  <button
                    onClick={() => handleIncrement(metric.id)}
                    className="p-1 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                
                <LogButton
                  variant={metric.id}
                  onClick={() => handleLog(metric.id)}
                >
                  Log {metric.id === 'steps' ? customValues[metric.id] : customValues[metric.id]}
                </LogButton>
              </div>
            </div>
          </ActionCard>
        );
      })}
      
      <ActionCard className="bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="text-center">
          <h3 className="font-semibold text-text mb-2">Great Progress!</h3>
          <p className="text-sm text-muted">
            Keep up the consistency to build lasting healthy habits.
          </p>
        </div>
      </ActionCard>
    </div>
  );
};