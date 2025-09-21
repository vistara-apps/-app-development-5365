import React from 'react';

export const ActionCard = ({ children, className = '', active = false, onClick }) => {
  return (
    <div
      className={`action-card ${active ? 'active' : ''} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};