import React from 'react';

// Scroll Animation Wrapper Component
export const ScrollAnimationWrapper = ({ children, className = '' }) => {
  return <div className={className}>{children}</div>;
};

// Button Component
export const CTAButton = ({ children, variant = 'primary', size = 'md', ...props }) => {
  const baseStyles = 'rounded-lg font-bold transition-all transform hover:scale-105';
  
  const variants = {
    primary: 'bg-accent text-white hover:bg-orange-700',
    secondary: 'bg-primary text-white hover:bg-blue-700',
    outline: 'border-2 border-primary text-primary hover:bg-primary-light',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default ScrollAnimationWrapper;
