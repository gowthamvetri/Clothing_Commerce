import React from 'react';
import { Link } from 'react-router-dom';
import { HiChevronRight } from 'react-icons/hi2';

export default function Breadcrumb({ items }) {
  return (
    <nav className="flex items-center gap-2 text-sm mb-6">
      {items.map((item, i) => (
        <React.Fragment key={i}>
          {i > 0 && <HiChevronRight className="w-4 h-4 text-on-surface-variant" />}
          {item.href ? (
            <Link to={item.href} className="text-on-surface-variant hover:text-primary-400 transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-on-surface-variant font-medium">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}
