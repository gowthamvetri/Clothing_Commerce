import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';
import { HiOutlineShoppingBag, HiOutlineChevronRight } from 'react-icons/hi2';
import { format } from 'date-fns';
import orderService from '../../services/orderService';
import EmptyState from '../../components/common/EmptyState';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import PageBanner from '../../components/common/PageBanner';

import ordersIllustration from '../../assets/illustrations/orders_illustration.jpg';

const OrderHistoryPage = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await orderService.getAll({ status: statusFilter !== 'all' ? statusFilter : undefined });
        setOrders(response.data.orders || response.data || []);
      } catch (error) {
        toast.error('Failed to load orders');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [statusFilter]);

  const getStatusBadgeClass = (status) => {
    switch (status.toLowerCase()) {
      case 'pending': return 'badge-warning';
      case 'confirmed': return 'bg-blue-500/10 text-blue-500 border border-blue-500/20';
      case 'processing': return 'bg-purple-500/10 text-purple-500 border border-purple-500/20';
      case 'shipped': return 'bg-cyan-500/10 text-cyan-500 border border-cyan-500/20';
      case 'delivered': return 'badge-success';
      case 'cancelled': return 'badge-danger';
      default: return 'badge';
    }
  };

  if (loading) return <div className="page-container flex justify-center py-20"><LoadingSpinner /></div>;

  return (
    <div className="page-container py-8 max-w-5xl mx-auto">
      <PageBanner 
        title="Order History"
        description="Track, manage and view your recent purchases."
        illustration={ordersIllustration}
        backgroundColor="bg-blue-400"
        textColor="text-black"
      />
      <div className="flex flex-col sm:flex-row justify-end items-start sm:items-center mb-8 gap-4">
        
        <select 
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input-field py-2"
        >
          <option value="all">All Orders</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {orders.length === 0 ? (
        <EmptyState 
          icon={<HiOutlineShoppingBag />}
          title="No orders found"
          message={statusFilter === 'all' ? "You haven't placed any orders yet." : `No orders found with status '${statusFilter}'.`}
          action={{ label: "Start Shopping", onClick: () => navigate('/products') }}
        />
      ) : (
        <div className="space-y-4">
          {orders.map((order, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: index * 0.05 }}
              key={order._id}
              onClick={() => navigate(`/order-tracking/${order._id}`)}
              className="glass-card p-6 rounded-2xl cursor-pointer hover:border-primary-500/50 transition-colors group"
            >
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-on-surface">Order #{order._id.substring(order._id.length - 8).toUpperCase()}</span>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize ${getStatusBadgeClass(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400">
                    Placed on {format(new Date(order.createdAt), 'MMM dd, yyyy')}
                  </p>
                </div>
                
                <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto border-t border-2 border-black md:border-none pt-4 md:pt-0">
                  <div className="text-left md:text-right">
                    <p className="text-sm text-gray-400">{order.items?.length || 0} items</p>
                    <p className="font-bold text-on-surface text-lg">₹{(order.totalAmount || 0).toFixed(2)}</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center group-hover:bg-primary-900/50 group-hover:text-primary-400 transition-colors">
                    <HiOutlineChevronRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
              
              {order.items && order.items.length > 0 && (
                <div className="mt-4 flex -space-x-2 overflow-hidden">
                  {order.items.slice(0, 5).map((item, i) => (
                    <div key={i} className="inline-block h-10 w-10 rounded-full ring-2 ring-black bg-white overflow-hidden">
                      <img 
                        src={item.product?.images?.[0] ? (item.product.images[0].startsWith('http') ? item.product.images[0] : `http://localhost:3001${item.product.images[0]}`) : 'https://via.placeholder.com/40'} 
                        alt={item.product?.name || 'Product'} 
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                  {order.items.length > 5 && (
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-full ring-2 ring-black bg-surface-container text-xs font-medium text-on-surface">
                      +{order.items.length - 5}
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistoryPage;
