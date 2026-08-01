import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { HiOutlineEye, HiXMark } from 'react-icons/hi2';
import { format } from 'date-fns';
import orderService from '../../services/orderService';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const OrderManagementPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const statuses = ['All', 'Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
  const statusColors = {
    'Pending': 'text-warning-500 bg-warning-500/10',
    'Confirmed': 'text-blue-500 bg-blue-500/10',
    'Processing': 'text-purple-500 bg-purple-500/10',
    'Shipped': 'text-primary-500 bg-primary-500/10',
    'Delivered': 'text-success-500 bg-success-500/10',
    'Cancelled': 'text-danger-500 bg-danger-500/10'
  };

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await orderService.getAll({ limit: 50 });
      setOrders(response.data.orders || []);
    } catch (error) {
      toast.error('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await orderService.updateStatus(id, newStatus);
      toast.success(`Order status updated to ${newStatus}`);
      fetchOrders();
      if (selectedOrder && selectedOrder._id === id) {
        setSelectedOrder({ ...selectedOrder, status: newStatus });
      }
    } catch (error) {
      toast.error('Failed to update order status');
    }
  };

  const filteredOrders = statusFilter === 'All' 
    ? orders 
    : orders.filter(o => o.status === statusFilter);

  const viewOrderDetails = (order) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  return (
    <div className="page-container p-6 bg-background min-h-screen text-on-surface">
      <h1 className="text-2xl font-bold mb-6">Order Management</h1>

      <div className="glass-card border border-2 border-black rounded-xl overflow-hidden p-6">
        <div className="flex flex-wrap gap-2 mb-6">
          {statuses.map(status => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                statusFilter === status 
                  ? 'bg-primary-600 text-on-surface' 
                  : 'bg-surface border border-2 border-black text-on-surface-variant hover:bg-white'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center p-8"><LoadingSpinner /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="admin-table w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-2 border-black text-on-surface-variant">
                  <th className="py-3 px-4 font-medium">Order ID</th>
                  <th className="py-3 px-4 font-medium">Customer</th>
                  <th className="py-3 px-4 font-medium">Items</th>
                  <th className="py-3 px-4 font-medium">Total</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium">Payment</th>
                  <th className="py-3 px-4 font-medium">Date</th>
                  <th className="py-3 px-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.length === 0 ? (
                  <tr><td colSpan="8" className="py-8 text-center text-on-surface-variant">No orders found.</td></tr>
                ) : (
                  filteredOrders.map(order => (
                    <tr key={order._id} className="border-b border-2 border-black hover:bg-white/50">
                      <td className="py-3 px-4 text-primary-400">#{order._id.substring(0, 8)}</td>
                      <td className="py-3 px-4 font-medium">{order.user?.name || 'Guest'}</td>
                      <td className="py-3 px-4 text-on-surface-variant">{order.items?.length || 0}</td>
                      <td className="py-3 px-4 font-bold">₹{order.totalAmount}</td>
                      <td className="py-3 px-4">
                        <select 
                          value={order.status}
                          onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                          className={`bg-surface border border-2 border-black rounded px-2 py-1 text-sm outline-none ${statusColors[order.status] || ''}`}
                        >
                          {statuses.filter(s => s !== 'All').map(s => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs ${order.paymentStatus === 'Completed' ? 'bg-success-500/10 text-success-500' : 'bg-warning-500/10 text-warning-500'}`}>
                          {order.paymentStatus || 'Pending'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-on-surface-variant text-sm">
                        {(order.createdAt && !isNaN(new Date(order.createdAt).getTime())) ? format(new Date(order.createdAt), 'MMM dd, yyyy') : '-'}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button onClick={() => viewOrderDetails(order)} className="text-blue-400 hover:text-blue-300 p-2 flex items-center justify-end space-x-1 ml-auto">
                          <HiOutlineEye className="w-5 h-5" /> <span>View</span>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {isModalOpen && selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-surface border border-2 border-black rounded-xl w-full max-w-3xl my-8 relative">
            <div className="flex justify-between items-center p-6 border-b border-2 border-black">
              <h2 className="text-xl font-bold">Order Details: #{selectedOrder._id.substring(0, 8)}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-on-surface-variant hover:text-on-surface"><HiXMark className="w-6 h-6" /></button>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-background p-4 rounded-lg border border-dark-800">
                  <h3 className="text-on-surface-variant text-sm font-bold uppercase mb-2">Customer Info</h3>
                  <p className="text-on-surface">{selectedOrder.user?.name}</p>
                  <p className="text-on-surface-variant text-sm">{selectedOrder.user?.email}</p>
                  <p className="text-on-surface-variant text-sm">{selectedOrder.shippingAddress?.phone}</p>
                </div>
                <div className="bg-background p-4 rounded-lg border border-dark-800">
                  <h3 className="text-on-surface-variant text-sm font-bold uppercase mb-2">Shipping Address</h3>
                  <p className="text-on-surface">{selectedOrder.shippingAddress?.street}</p>
                  <p className="text-on-surface-variant text-sm">{selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.state} {selectedOrder.shippingAddress?.zipCode}</p>
                  <p className="text-on-surface-variant text-sm">{selectedOrder.shippingAddress?.country}</p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold mb-3">Order Items</h3>
                <div className="bg-background border border-dark-800 rounded-lg overflow-hidden">
                  <table className="w-full text-left">
                    <thead className="bg-surface">
                      <tr>
                        <th className="py-2 px-4 text-on-surface-variant text-sm font-medium">Product</th>
                        <th className="py-2 px-4 text-on-surface-variant text-sm font-medium">Price</th>
                        <th className="py-2 px-4 text-on-surface-variant text-sm font-medium">Qty</th>
                        <th className="py-2 px-4 text-on-surface-variant text-sm font-medium text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-dark-800">
                      {selectedOrder.items?.map((item, idx) => (
                        <tr key={idx}>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-3">
                              <img src={item.product?.images?.[0] ? (item.product.images[0].startsWith('http') ? item.product.images[0] : `http://localhost:3001${item.product.images[0]}`) : 'https://picsum.photos/200'} alt="" className="w-10 h-10 rounded object-cover" />
                              <div>
                                <p className="text-sm font-medium">{item.product?.name || 'Unknown Product'}</p>
                                {item.variant && <p className="text-xs text-on-surface-variant">{item.variant.color} / {item.variant.size}</p>}
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-sm">₹{item.price}</td>
                          <td className="py-3 px-4 text-sm">{item.quantity}</td>
                          <td className="py-3 px-4 text-sm text-right font-medium">₹{item.price * item.quantity}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="flex justify-end">
                <div className="w-full md:w-1/2 bg-background p-4 rounded-lg border border-dark-800 space-y-2">
                  <div className="flex justify-between text-on-surface-variant text-sm">
                    <span>Subtotal</span>
                    <span>₹{selectedOrder.totalAmount - (selectedOrder.shippingCost || 0)}</span>
                  </div>
                  <div className="flex justify-between text-on-surface-variant text-sm">
                    <span>Shipping</span>
                    <span>₹{selectedOrder.shippingCost || 0}</span>
                  </div>
                  <div className="flex justify-between text-on-surface font-bold text-lg pt-2 border-t border-dark-800">
                    <span>Total</span>
                    <span>₹{selectedOrder.totalAmount}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end p-6 border-t border-2 border-black bg-background rounded-b-xl">
              <button onClick={() => setIsModalOpen(false)} className="px-6 py-2 rounded-lg bg-white hover:bg-surface-container text-on-surface font-medium">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderManagementPage;
