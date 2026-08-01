import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';
import { HiOutlineArrowLeft, HiOutlineCheck, HiOutlineTruck, HiOutlineMapPin, HiOutlineCreditCard } from 'react-icons/hi2';
import { format, addDays } from 'date-fns';
import orderService from '../../services/orderService';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const OrderTrackingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchOrder = async () => {
    try {
      const response = await orderService.getById(id);
      setOrder(response.data);
    } catch (error) {
      toast.error('Failed to load order details');
      navigate('/orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [id, navigate]);

  const handleCancelOrder = async () => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      try {
        await orderService.updateStatus(id, 'cancelled');
        toast.success('Order cancelled successfully');
        fetchOrder();
      } catch (error) {
        toast.error('Failed to cancel order');
      }
    }
  };

  if (loading) return <div className="page-container flex justify-center py-20"><LoadingSpinner /></div>;
  if (!order) return null;

  const steps = ['pending', 'confirmed', 'processing', 'shipped', 'delivered'];
  const currentStepIndex = steps.indexOf(order.status.toLowerCase());
  const isCancelled = order.status.toLowerCase() === 'cancelled';

  const estimatedDelivery = addDays(new Date(order.createdAt), 7);

  return (
    <div className="page-container py-8 max-w-4xl mx-auto">
      <button 
        onClick={() => navigate('/orders')}
        className="flex items-center text-gray-400 hover:text-primary-400 mb-6 transition-colors"
      >
        <HiOutlineArrowLeft className="mr-2 h-4 w-4" />
        Back to Orders
      </button>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-on-surface mb-2">
            Order #{order._id.substring(order._id.length - 8).toUpperCase()}
          </h1>
          <p className="text-gray-400">
            Placed on {format(new Date(order.createdAt), 'MMMM dd, yyyy')}
          </p>
        </div>
        
        {order.status.toLowerCase() === 'pending' && (
          <button onClick={handleCancelOrder} className="btn-danger py-2">
            Cancel Order
          </button>
        )}
      </div>

      {/* Tracking Timeline */}
      <div className="glass-card p-6 rounded-2xl mb-8 overflow-hidden">
        <h2 className="text-lg font-bold text-on-surface mb-6">Tracking Status</h2>
        
        {isCancelled ? (
          <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl text-center">
            <h3 className="text-red-500 font-bold text-lg mb-1">Order Cancelled</h3>
            <p className="text-red-400 text-sm">This order has been cancelled and will not be delivered.</p>
          </div>
        ) : (
          <div className="relative">
            <div className="absolute left-0 sm:left-auto sm:top-5 w-0.5 sm:w-full h-full sm:h-0.5 bg-surface-container ml-5 sm:ml-0 z-0"></div>
            
            <div className="flex flex-col sm:flex-row justify-between gap-6 sm:gap-0 relative z-10">
              {steps.map((step, index) => {
                const isCompleted = index <= currentStepIndex;
                const isCurrent = index === currentStepIndex;
                
                return (
                  <div key={step} className="flex sm:flex-col items-center gap-4 sm:gap-2">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 border-2 border-black shrink-0
                      ${isCompleted ? 'bg-primary-500 text-on-surface' : 'bg-surface-container text-gray-500'}
                      ${isCurrent ? 'ring-4 ring-primary-500/20' : ''}
                    `}>
                      {isCompleted ? <HiOutlineCheck className="w-5 h-5" /> : <span className="w-2 h-2 rounded-full bg-current opacity-50"></span>}
                    </div>
                    <div>
                      <h4 className={`font-semibold capitalize sm:text-center ${isCompleted ? 'text-on-surface' : 'text-gray-500'}`}>
                        {step}
                      </h4>
                      {isCurrent && index < steps.length - 1 && (
                        <p className="text-xs text-primary-400 sm:text-center mt-1">In Progress</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {!isCancelled && (
          <div className="mt-8 bg-white/50 p-4 rounded-xl flex items-center gap-4">
            <div className="w-12 h-12 bg-primary-900/50 text-primary-400 rounded-full flex items-center justify-center shrink-0">
              <HiOutlineTruck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-on-surface font-medium">Estimated Delivery</h4>
              <p className="text-primary-400 font-bold">{format(estimatedDelivery, 'EEEE, MMM dd, yyyy')}</p>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Order Items */}
        <div className="md:col-span-2 space-y-6">
          <h2 className="text-xl font-bold text-on-surface mb-4">Order Items</h2>
          <div className="space-y-4">
            {order.items?.map((item, index) => (
              <div key={index} className="glass-card p-4 rounded-xl flex gap-4">
                <div className="w-20 h-20 bg-white rounded-lg overflow-hidden shrink-0">
                  <img 
                    src={item.product?.images?.[0] ? (item.product.images[0].startsWith('http') ? item.product.images[0] : `http://localhost:3001${item.product.images[0]}`) : 'https://via.placeholder.com/100'} 
                    alt={item.product?.name || 'Product'} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-on-surface font-medium truncate">{item.product?.name || 'Unknown Product'}</h4>
                  <p className="text-sm text-gray-400 mt-1">Qty: {item.quantity}</p>
                  <p className="text-primary-400 font-bold mt-2">₹{(item.price || 0).toFixed(2)}</p>
                </div>
                <div className="text-right">
                  <p className="text-on-surface font-bold">₹{((item.price || 0) * (item.quantity || 1)).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="space-y-6">
          <div className="glass-card p-6 rounded-xl">
            <h3 className="font-bold text-on-surface mb-4">Payment Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span>₹{((order.totalAmount || 0) - (order.shippingFee || 0)).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Shipping</span>
                <span>₹{(order.shippingFee || 0).toFixed(2)}</span>
              </div>
              <div className="pt-3 border-t border-2 border-black flex justify-between text-on-surface font-bold text-lg">
                <span>Total</span>
                <span className="text-primary-400">₹{(order.totalAmount || 0).toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-xl">
            <h3 className="font-bold text-on-surface mb-4 flex items-center gap-2">
              <HiOutlineMapPin className="text-primary-400" />
              Shipping Address
            </h3>
            {order.shippingAddress ? (
              <div className="text-sm text-gray-400 space-y-1">
                <p className="text-on-surface font-medium">{order.shippingAddress.name}</p>
                <p>{order.shippingAddress.addressLine1}</p>
                {order.shippingAddress.addressLine2 && <p>{order.shippingAddress.addressLine2}</p>}
                <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
                <p>Phone: {order.shippingAddress.phone}</p>
              </div>
            ) : (
              <p className="text-sm text-gray-400">Address details not available</p>
            )}
          </div>

          <div className="glass-card p-6 rounded-xl">
            <h3 className="font-bold text-on-surface mb-4 flex items-center gap-2">
              <HiOutlineCreditCard className="text-primary-400" />
              Payment Method
            </h3>
            <p className="text-sm text-gray-400 capitalize">{order.paymentMethod || 'Not specified'}</p>
            <p className="text-xs mt-1">
              Status: <span className={order.paymentStatus === 'paid' ? 'text-green-400' : 'text-yellow-400'}>{order.paymentStatus || 'pending'}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTrackingPage;
