import React from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineHeart, HiHeart, HiOutlineShoppingBag, HiStar } from 'react-icons/hi2';
import { motion } from 'framer-motion';

export default function ProductCard({ product, onAddToCart, onToggleWishlist, isWishlisted }) {
  const price = product.salePrice || product.basePrice;
  const hasDiscount = product.salePrice && product.salePrice < product.basePrice;
  const discountPercent = hasDiscount
    ? Math.round(((product.basePrice - product.salePrice) / product.basePrice) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group bg-white border border-slate-200 rounded-[24px] overflow-hidden hover:-translate-y-1 hover:shadow-sm transition-all duration-300 flex flex-col h-full"
    >
      <Link to={`/product/${product._id}`} className="block border-b-2 border-black relative">
        <div className="relative aspect-square overflow-hidden bg-surface-container-lowest">
          <img
            src={product.images?.[0] ? (product.images[0].startsWith('http') ? product.images[0] : `http://localhost:3001${product.images[0]}`) : 'https://via.placeholder.com/400x400?text=No+Image'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {hasDiscount && (
            <span className="absolute top-3 left-3 bg-red-500 text-on-surface text-xs font-bold px-2 py-1 rounded-lg">
              -{discountPercent}%
            </span>
          )}
          {product.stock <= 0 && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <span className="text-on-surface font-semibold bg-white/80 px-4 py-2 rounded-lg">Out of Stock</span>
            </div>
          )}
        </div>
      </Link>

      <div className="p-5 flex flex-col flex-grow bg-white">
        <Link to={`/product/${product._id}`}>
          <h3 className="font-bold text-on-surface text-lg group-hover:text-primary transition-colors line-clamp-1 mb-1 font-sans">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs font-label uppercase tracking-widest text-on-surface-variant mb-2">{product.category}</p>

        <div className="flex items-center gap-1 mb-3">
          <HiStar className="w-4 h-4 text-amber-400" />
          <span className="text-sm text-on-surface-variant">{product.rating?.toFixed(1) || '0.0'}</span>
          <span className="text-xs text-on-surface-variant">({product.reviewCount || 0})</span>
        </div>

        <div className="flex items-center justify-between mt-auto pt-2">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black text-on-surface">₹{price}</span>
            {hasDiscount && (
              <span className="text-sm font-bold text-on-surface-variant line-through opacity-70">₹{product.basePrice}</span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={(e) => { e.preventDefault(); onToggleWishlist?.(product); }}
              className="p-2.5 rounded-full border border-slate-200 hover:bg-secondary-container hover:-translate-y-0.5 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-on-surface transition-all active:translate-y-0 active:shadow-none bg-white"
            >
              {isWishlisted ? <HiHeart className="w-5 h-5 text-error" /> : <HiOutlineHeart className="w-5 h-5 text-black" />}
            </button>
            <button
              onClick={(e) => { e.preventDefault(); onAddToCart?.(product); }}
              disabled={product.stock <= 0}
              className="p-2.5 rounded-full border border-slate-200 bg-primary-container text-black hover:-translate-y-0.5 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all active:translate-y-0 active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <HiOutlineShoppingBag className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
