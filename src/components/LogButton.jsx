import React from 'react';

export const LogButton = ({ children, variant = 'default', onClick, disabled = false }) => {
  const baseClasses = 'log-button';
  const variantClasses = {
    water: 'log-button water',
    steps: 'log-button steps', 
    mood: 'log-button mood',
    default: 'log-button bg-primary text-white hover:bg-primary/90'
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};