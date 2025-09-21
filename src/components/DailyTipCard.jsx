import React from 'react';
import { Lightbulb } from 'lucide-react';

export const DailyTipCard = ({ tip }) => {
  return (
    <div className="daily-tip-card animate-slide-up">
      <div className="flex items-start space-x-3">
        <Lightbulb className="text-accent mt-1 flex-shrink-0" size={20} />
        <div>
          <h3 className="font-semibold text-text mb-2">Today's Health Tip</h3>
          <p className="text-base leading-6 text-text">{tip}</p>
        </div>
      </div>
    </div>
  );
};