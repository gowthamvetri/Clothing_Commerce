import React from 'react';
import { HiOutlineShoppingBag, HiOutlineHeart, HiOutlineInbox } from 'react-icons/hi2';

const icons = {
  cart: HiOutlineShoppingBag,
  wishlist: HiOutlineHeart,
  default: HiOutlineInbox,
};

export default function EmptyState({ icon = 'default', title, description, action }) {
  const Icon = icons[icon] || icons.default;

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-20 h-20 rounded-full bg-white/50 flex items-center justify-center mb-6">
        <Icon className="w-10 h-10 text-on-surface-variant" />
      </div>
      <h3 className="text-xl font-semibold text-on-surface-variant mb-2">{title}</h3>
      {description && <p className="text-on-surface-variant mb-6 max-w-md">{description}</p>}
      {action && action}
    </div>
  );
}
