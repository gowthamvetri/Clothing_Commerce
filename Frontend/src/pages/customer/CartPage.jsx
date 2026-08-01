import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineShoppingCart, HiOutlineTrash, HiMinus, HiPlus, HiOutlineTicket } from 'react-icons/hi2';
import toast from 'react-hot-toast';
import useCartStore from '../../store/cartStore';
import couponService from '../../services/couponService';
import EmptyState from '../../components/common/EmptyState';
import PageBanner from '../../components/common/PageBanner';

import cartIllustration from '../../assets/illustrations/cart_illustration.jpg';

const CartPage = () => {
  const navigate = useNavigate();
  const { 
    items, 
    removeItem, 
    updateQty, 
    getSubtotal, 
    getTotal, 
    coupon, 
    discount,
    setCoupon,
    clearCoupon
  } = useCartStore();

  const [couponCode, setCouponCode] = useState('');
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);

  const handleUpdateQty = (id, newQty) => {
    if (newQty < 1) return;
    updateQty(id, newQty);
  };

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    try {
      setIsApplyingCoupon(true);
      const subtotal = getSubtotal();
      const { data } = await couponService.validate(couponCode, subtotal);
      
      if (data && data.data) {
        const discountAmount = (subtotal * data.data.discountPercentage) / 100;
        const cappedDiscount = data.data.maxDiscount ? Math.min(discountAmount, data.data.maxDiscount) : discountAmount;
        setCoupon(data.data, cappedDiscount);
        toast.success(`Coupon applied! You saved ₹${cappedDiscount.toLocaleString('en-IN')}`);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Invalid or expired coupon');
      clearCoupon();
    } finally {
      setIsApplyingCoupon(false);
    }
  };

  const handleRemoveCoupon = () => {
    clearCoupon();
    setCouponCode('');
    toast.success('Coupon removed');
  };

  if (items.length === 0) {
    return (
      <div className="page-container min-h-screen pt-24 pb-12 bg-background">
        <EmptyState 
          icon={<HiOutlineShoppingCart className="w-16 h-16" />}
          title="Your cart is empty"
          description="Looks like you haven't added anything to your cart yet."
          actionText="Continue Shopping"
          onAction={() => navigate('/shop')}
        />
      </div>
    );
  }

  const subtotal = getSubtotal();
  const shipping = subtotal > 999 ? 0 : 99;
  const total = getTotal() + shipping;

  return (
    <div className="page-container min-h-screen pt-24 pb-12 bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <PageBanner 
          title="Shopping Cart"
          description="Review your items, apply coupons, and checkout securely."
          illustration={cartIllustration}
          backgroundColor="bg-secondary-container"
          textColor="text-black"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-8 space-y-4">
            {items.map((item, index) => {
              const imageUrl = item.image
                ? (item.image.startsWith('http') ? item.image : `http://localhost:3001${item.image}`)
                : 'https://via.placeholder.com/400x400?text=No+Image';

              // Handle both new (productId) and old (product._id or string product) formats safely
              const id = item.productId || (typeof item.product === 'object' ? item.product?._id : item.product) || item._id;
              const name = item.name || (typeof item.product === 'object' ? item.product?.name : '') || 'Product';
              const price = item.price || (typeof item.product === 'object' ? item.product?.price : 0) || 0;
              const qty = item.qty || item.quantity || 1;

              return (
                <motion.div 
                  key={`${id}-${index}`}
                  layout
                  className="glass-card rounded-2xl p-4 sm:p-6 border border-2 border-black flex flex-col sm:flex-row gap-6 items-center"
                >
                  <div className="w-full sm:w-32 h-32 rounded-xl overflow-hidden bg-white shrink-0">
                    <img 
                      src={imageUrl} 
                      alt={name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-grow flex flex-col sm:flex-row justify-between items-center w-full gap-4">
                    <div className="text-center sm:text-left flex-grow">
                      {(() => {
                        const targetUrl = item.type === 'custom_fabric' || String(id).startsWith('custom-fabric')
                          ? '/designer?mode=fabric'
                          : item.type === 'custom_tshirt' || String(id).startsWith('custom-tshirt') || String(id).startsWith('custom-')
                          ? '/designer?mode=tshirt'
                          : `/product/${id}`;

                        return (
                          <Link to={targetUrl}>
                            <h3 className="text-lg font-semibold text-on-surface hover:text-primary-400 transition-colors">
                              {name}
                            </h3>
                          </Link>
                        );
                      })()}
                      <p className="text-xl font-bold text-primary-400 mt-2">₹{price.toLocaleString('en-IN')}</p>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="flex items-center bg-white rounded-xl border border-2 border-black">
                        <button 
                          onClick={() => handleUpdateQty(id, qty - 1)}
                          className="p-2 text-on-surface-variant hover:text-on-surface transition-colors"
                        >
                          <HiMinus className="w-4 h-4" />
                        </button>
                        <input 
                          type="number" 
                          min="1" 
                          value={qty}
                          onChange={(e) => handleUpdateQty(id, parseInt(e.target.value) || 1)}
                          className="w-12 text-center bg-transparent text-on-surface font-medium focus:outline-none"
                        />
                        <button 
                          onClick={() => handleUpdateQty(id, qty + 1)}
                          className="p-2 text-on-surface-variant hover:text-on-surface transition-colors"
                        >
                          <HiPlus className="w-4 h-4" />
                        </button>
                      </div>

                      <button 
                        onClick={() => removeItem(id)}
                        className="p-2 text-on-surface-variant hover:text-danger-500 hover:bg-danger-500/10 rounded-lg transition-colors"
                        title="Remove item"
                      >
                        <HiOutlineTrash className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-4">
            <div className="glass-card rounded-2xl p-6 border border-2 border-black sticky top-24">
              <h2 className="text-xl font-bold text-on-surface mb-6">Order Summary</h2>

              {/* Coupon Section */}
              <div className="mb-6">
                {!coupon ? (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <div className="relative flex-grow">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <HiOutlineTicket className="h-5 w-5 text-on-surface-variant" />
                      </div>
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        placeholder="Coupon code"
                        className="input-field w-full pl-10 bg-white/50 border-2 border-black focus:border-primary-500"
                      />
                    </div>
                    <button 
                      type="submit" 
                      disabled={isApplyingCoupon || !couponCode.trim()}
                      className="btn-secondary whitespace-nowrap px-4 py-2"
                    >
                      {isApplyingCoupon ? 'Applying...' : 'Apply'}
                    </button>
                  </form>
                ) : (
                  <div className="flex items-center justify-between bg-success-500/10 border border-success-500/20 rounded-xl p-3">
                    <div className="flex items-center gap-2 text-success-400">
                      <HiOutlineTicket className="h-5 w-5" />
                      <span className="font-medium">{coupon.code} Applied</span>
                    </div>
                    <button 
                      onClick={handleRemoveCoupon}
                      className="text-on-surface-variant hover:text-danger-400 transition-colors text-sm"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              {/* Totals */}
              <div className="space-y-4 text-sm mb-6">
                <div className="flex justify-between text-on-surface-variant">
                  <span>Subtotal</span>
                  <span className="text-on-surface font-medium">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-success-400">
                    <span>Discount</span>
                    <span>-₹{discount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-on-surface-variant">
                  <span>Shipping</span>
                  {shipping === 0 ? (
                    <span className="text-success-400 font-medium">Free</span>
                  ) : (
                    <span className="text-on-surface font-medium">₹{shipping.toLocaleString('en-IN')}</span>
                  )}
                </div>
                <div className="pt-4 border-t border-2 border-black flex justify-between items-center">
                  <span className="text-lg font-bold text-on-surface">Total</span>
                  <span className="text-2xl font-bold text-primary-400">₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <button 
                onClick={() => navigate('/checkout')}
                className="w-full btn-primary py-3 rounded-xl text-lg font-semibold shadow-lg shadow-primary-500/20 hover:shadow-primary-500/40 transition-all"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CartPage;
