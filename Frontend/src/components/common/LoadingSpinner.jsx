import React from 'react';

export default function LoadingSpinner({ size = 'md', text = '' }) {
  const sizes = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 gap-3">
      <div className={`${sizes[size]} relative`}>
        <div className={`${sizes[size]} border-2 border border-slate-200 border-t-primary-500 rounded-full animate-spin`} />
      </div>
      {text && <p className="text-on-surface-variant text-sm animate-pulse">{text}</p>}
    </div>
  );
}
