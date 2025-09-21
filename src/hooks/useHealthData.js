import { useState, useEffect } from 'react';

export const useHealthData = () => {
  const [healthLogs, setHealthLogs] = useState([]);
  const [activePlans, setActivePlans] = useState([]);
  
  // Daily health tips database
  const dailyTips = [
    "Start your day with a glass of water to kickstart your metabolism and hydrate your body after sleep.",
    "Take a 2-minute stretch break every hour. Try shoulder rolls and neck stretches to relieve tension.",
    "Practice the 20-20-20 rule: Every 20 minutes, look at something 20 feet away for 20 seconds.",
    "Add a handful of berries to your breakfast for antioxidants and natural sweetness.",
    "Take 5 deep breaths when you feel stressed. Inhale for 4 counts, hold for 4, exhale for 6.",
    "Walk for 10 minutes after each meal to aid digestion and boost energy levels.",
    "Keep healthy snacks within reach: nuts, fruits, or cut vegetables for better food choices."
  ];

  // Initialize with some sample data
  useEffect(() => {
    const today = new Date();
    const sampleLogs = [
      {
        id: '1',
        timestamp: today.toISOString(),
        metricType: 'water',
        value: 3,
        notes: ''
      },
      {
        id: '2', 
        timestamp: today.toISOString(),
        metricType: 'steps',
        value: 5000,
        notes: ''
      },
      {
        id: '3',
        timestamp: today.toISOString(),
        metricType: 'mood',
        value: 4,
        notes: ''
      }
    ];
    
    setHealthLogs(sampleLogs);
  }, []);

  const logMetric = (metricType, value, notes = '') => {
    const newLog = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      metricType,
      value,
      notes
    };
    
    setHealthLogs(prev => [newLog, ...prev]);
  };

  const getCurrentTip = () => {
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
    return dailyTips[dayOfYear % dailyTips.length];
  };

  const getTodayStats = () => {
    const today = new Date().toDateString();
    const todayLogs = healthLogs.filter(log => 
      new Date(log.timestamp).toDateString() === today
    );

    const stats = {
      water: 0,
      steps: 0,
      mood: 0
    };

    todayLogs.forEach(log => {
      if (log.metricType === 'water') {
        stats.water += log.value;
      } else if (log.metricType === 'steps') {
        stats.steps += log.value;
      } else if (log.metricType === 'mood') {
        stats.mood = Math.max(stats.mood, log.value);
      }
    });

    return stats;
  };

  const getWeeklyProgress = () => {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    
    const weekLogs = healthLogs.filter(log => 
      new Date(log.timestamp) >= oneWeekAgo
    );

    // Simple progress calculation based on activity
    const daysWithActivity = new Set(
      weekLogs.map(log => new Date(log.timestamp).toDateString())
    ).size;
    
    return Math.round((daysWithActivity / 7) * 100);
  };

  return {
    dailyTips,
    healthLogs,
    activePlans,
    logMetric,
    getCurrentTip,
    getTodayStats,
    getWeeklyProgress
  };
};