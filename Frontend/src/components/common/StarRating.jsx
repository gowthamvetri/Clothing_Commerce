import React from 'react';
import { HiStar } from 'react-icons/hi2';

export default function StarRating({ rating = 0, onChange, size = 'md', readonly = false }) {
  const sizes = { sm: 'w-4 h-4', md: 'w-5 h-5', lg: 'w-6 h-6' };

  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={readonly}
          onClick={() => onChange?.(star)}
          className={`${readonly ? 'cursor-default' : 'cursor-pointer hover:scale-110'} transition-transform`}
        >
          <HiStar
            className={`${sizes[size]} ${
              star <= rating ? 'text-amber-400' : 'text-on-surface-variant'
            } transition-colors`}
          />
        </button>
      ))}
    </div>
  );
}
