import React from 'react';

export const FrameContainer = ({ children, className = '' }) => {
  return (
    <div className={`frame-container ${className}`}>
      {children}
    </div>
  );
};