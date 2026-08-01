import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineShieldCheck, HiOutlineCreditCard } from 'react-icons/hi2';
import toast from 'react-hot-toast';

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { orderId, amount, method } = location.state || { orderId: 'simulated', amount: 999, method: 'Card' };
  
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState(method);

  useEffect(() => {
    if (!location.state && !orderId) {
      // Direct visit without state
    }
  }, [location, orderId]);

  const handlePayment = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate payment processing delay
    setTimeout(() => {
      setLoading(false);
      toast.success('Payment successful!');
      if (orderId !== 'simulated') {
        navigate(`/order-confirmation/${orderId}`);
      } else {
        navigate('/shop');
      }
    }, 2000);
  };

  return (
    <div className="page-container min-h-screen pt-24 pb-12 bg-background flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full mx-4"
      >
        <div className="glass-card rounded-3xl p-8 border border-2 border-black shadow-2xl relative overflow-hidden">
          
          {/* Decorative blur */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary-500/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-primary-600/20 rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-500/10 text-primary-400 mb-4">
                <HiOutlineShieldCheck className="w-8 h-8" />
              </div>
              <h1 className="text-2xl font-bold text-on-surface mb-2">Secure Payment</h1>
              <p className="text-on-surface-variant">Complete your purchase securely</p>
            </div>

            <div className="bg-white/50 rounded-2xl p-4 border border-2 border-black mb-8 flex justify-between items-center">
              <span className="text-on-surface-variant font-medium">Amount to Pay</span>
              <span className="text-2xl font-bold text-primary-400">₹{amount.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex gap-4 mb-6">
              <button 
                onClick={() => setPaymentMethod('Card')}
                className={`flex-1 py-3 px-4 rounded-xl border text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                  paymentMethod === 'Card' 
                    ? 'border-primary-500 bg-primary-500/10 text-primary-400' 
                    : 'border-2 border-black bg-white/50 text-on-surface-variant hover:border-on-surface-variant'
                }`}
              >
                <HiOutlineCreditCard className="w-5 h-5" />
                Card
              </button>
              <button 
                onClick={() => setPaymentMethod('UPI')}
                className={`flex-1 py-3 px-4 rounded-xl border text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                  paymentMethod === 'UPI' 
                    ? 'border-primary-500 bg-primary-500/10 text-primary-400' 
                    : 'border-2 border-black bg-white/50 text-on-surface-variant hover:border-on-surface-variant'
                }`}
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm4 0h-2v-6h2v6zm-2-8h-2V7h2v2z" />
                </svg>
                UPI
              </button>
            </div>

            <form onSubmit={handlePayment} className="space-y-5">
              {paymentMethod === 'Card' ? (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="space-y-5"
                >
                  <div>
                    <label className="block text-sm font-medium text-on-surface-variant mb-1">Card Number</label>
                    <input 
                      type="text" 
                      placeholder="0000 0000 0000 0000" 
                      maxLength="19"
                      required
                      className="input-field w-full bg-white/50 font-mono tracking-wider"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-on-surface-variant mb-1">Expiry Date</label>
                      <input 
                        type="text" 
                        placeholder="MM/YY" 
                        maxLength="5"
                        required
                        className="input-field w-full bg-white/50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-on-surface-variant mb-1">CVV</label>
                      <input 
                        type="password" 
                        placeholder="•••" 
                        maxLength="4"
                        required
                        className="input-field w-full bg-white/50 text-center tracking-[0.5em]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface-variant mb-1">Name on Card</label>
                    <input 
                      type="text" 
                      placeholder="John Doe" 
                      required
                      className="input-field w-full bg-white/50"
                    />
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="space-y-5"
                >
                  <div>
                    <label className="block text-sm font-medium text-on-surface-variant mb-1">UPI ID</label>
                    <input 
                      type="text" 
                      placeholder="username@upi" 
                      required
                      className="input-field w-full bg-white/50"
                    />
                  </div>
                  <p className="text-xs text-on-surface-variant text-center">
                    A payment request will be sent to your UPI app.
                  </p>
                </motion.div>
              )}

              <button 
                type="submit" 
                disabled={loading}
                className="w-full btn-primary py-3.5 rounded-xl text-lg font-semibold mt-4 flex justify-center items-center gap-2"
              >
                {loading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  `Pay ₹${amount.toLocaleString('en-IN')}`
                )}
              </button>
            </form>
            
            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-on-surface-variant">
              <HiOutlineShieldCheck className="w-4 h-4" />
              <span>Payments are 100% secure and encrypted</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PaymentPage;
