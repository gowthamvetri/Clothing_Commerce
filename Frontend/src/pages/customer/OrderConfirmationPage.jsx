import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiCheckCircle, HiOutlineTruck, HiOutlineShoppingBag, HiOutlineArrowRight } from 'react-icons/hi2';
import toast from 'react-hot-toast';
import orderService from '../../services/orderService';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const OrderConfirmationPage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orderId) {
      navigate('/shop');
      return;
    }
    fetchOrderDetails();
  }, [orderId]);

  const fetchOrderDetails = async () => {
    try {
      setLoading(true);
      const { data } = await orderService.getById(orderId);
      setOrder(data.data || data);
    } catch (error) {
      toast.error('Could not fetch order details');
      navigate('/shop');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="page-container min-h-screen pt-24 flex justify-center"><LoadingSpinner /></div>;
  if (!order) return null;

  return (
    <div className="page-container min-h-screen pt-24 pb-12 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-2 border-black shadow-2xl relative overflow-hidden text-center mb-8">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-success-500 to-primary-500" />
          
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="inline-flex justify-center mb-6 text-success-500 bg-success-500/10 p-4 rounded-full"
          >
            <HiCheckCircle className="w-20 h-20" />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-3xl sm:text-4xl font-bold text-on-surface mb-4">Order Placed Successfully!</h1>
            <p className="text-on-surface-variant text-lg max-w-lg mx-auto mb-2">
              Thank you for your purchase. Your order has been received and is being processed.
            </p>
            <p className="text-primary-400 font-medium text-lg mb-8">
              Order ID: #{order.orderId || order._id?.substring(order._id.length - 8).toUpperCase()}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button 
              onClick={() => navigate(`/order-tracking/${order._id}`)}
              className="btn-primary w-full sm:w-auto px-8 py-3 rounded-xl flex items-center justify-center gap-2"
            >
              <HiOutlineTruck className="w-5 h-5" />
              Track Order
            </button>
            <button 
              onClick={() => navigate('/shop')}
              className="btn-secondary w-full sm:w-auto px-8 py-3 rounded-xl flex items-center justify-center gap-2"
            >
              <HiOutlineShoppingBag className="w-5 h-5" />
              Continue Shopping
            </button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="glass-card rounded-2xl p-6 border border-2 border-black">
            <h3 className="text-lg font-semibold text-on-surface mb-4 border-b border-2 border-black pb-3">
              Shipping Address
            </h3>
            <div className="text-on-surface-variant space-y-1">
              <p className="font-medium text-on-surface">{order.shippingAddress?.fullName}</p>
              <p>{order.shippingAddress?.addressLine1}</p>
              {order.shippingAddress?.addressLine2 && <p>{order.shippingAddress?.addressLine2}</p>}
              <p>{order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.pincode}</p>
              <p>{order.shippingAddress?.country}</p>
              <p className="mt-2 text-sm">Phone: {order.shippingAddress?.phone}</p>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-2 border-black">
            <h3 className="text-lg font-semibold text-on-surface mb-4 border-b border-2 border-black pb-3">
              Order Summary
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-on-surface-variant">
                <span>Payment Method</span>
                <span className="text-on-surface font-medium">{order.paymentMethod}</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>Items Subtotal</span>
                <span className="text-on-surface">₹{order.itemsPrice?.toLocaleString('en-IN')}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-success-400">
                  <span>Discount</span>
                  <span>-₹{order.discount?.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between text-on-surface-variant">
                <span>Shipping</span>
                <span className="text-on-surface">
                  {order.shippingPrice === 0 ? <span className="text-success-400">Free</span> : `₹${order.shippingPrice?.toLocaleString('en-IN')}`}
                </span>
              </div>
              <div className="pt-3 border-t border-2 border-black flex justify-between items-center">
                <span className="text-base font-bold text-on-surface">Total Amount</span>
                <span className="text-xl font-bold text-primary-400">₹{order.totalPrice?.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default OrderConfirmationPage;
