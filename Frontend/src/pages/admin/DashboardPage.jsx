import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { 
  HiOutlineCurrencyRupee, HiOutlineShoppingBag, 
  HiOutlineUsers, HiOutlineCube, HiOutlineExclamationTriangle
} from 'react-icons/hi2';
import adminService from '../../services/adminService';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import PageBanner from '../../components/common/PageBanner';

import dashboardIllustration from '../../assets/illustrations/dashboard_illustration.jpg';

const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6'];

const StatCard = ({ title, value, icon: Icon, colorClass, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="glass-card p-6 rounded-xl border border-2 border-black flex items-center space-x-4"
  >
    <div className={`p-4 rounded-lg ${colorClass} bg-opacity-10`}>
      <Icon className={`w-8 h-8 ${colorClass.replace('bg-', 'text-')}`} />
    </div>
    <div>
      <p className="text-on-surface-variant text-sm font-medium">{title}</p>
      <h3 className="text-2xl font-bold text-on-surface">{value}</h3>
    </div>
  </motion.div>
);

const DashboardPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await adminService.getDashboard();
        setData(response.data);
      } catch (error) {
        console.error('Failed to fetch dashboard data', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) return <div className="p-8 flex justify-center"><LoadingSpinner /></div>;
  if (!data) return <div className="p-8 text-center text-on-surface-variant">Failed to load dashboard</div>;

  const { stats, revenueData, recentOrders, lowStockAlerts, orderStatusDistribution } = data;

  return (
    <div className="page-container p-6 space-y-6 bg-background min-h-screen">
      <PageBanner 
        title="Admin Dashboard"
        description="Monitor sales, track revenue, and manage store operations."
        illustration={dashboardIllustration}
        backgroundColor="bg-primary"
        textColor="text-white"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Revenue" 
          value={`₹${stats?.totalRevenue?.toLocaleString() || 0}`}
          icon={HiOutlineCurrencyRupee}
          colorClass="bg-primary-500 text-primary-500"
          delay={0.1}
        />
        <StatCard 
          title="Total Orders" 
          value={stats?.totalOrders || 0}
          icon={HiOutlineShoppingBag}
          colorClass="bg-blue-500 text-blue-500"
          delay={0.2}
        />
        <StatCard 
          title="Total Customers" 
          value={stats?.totalCustomers || 0}
          icon={HiOutlineUsers}
          colorClass="bg-emerald-500 text-emerald-500"
          delay={0.3}
        />
        <StatCard 
          title="Total Products" 
          value={stats?.totalProducts || 0}
          icon={HiOutlineCube}
          colorClass="bg-purple-500 text-purple-500"
          delay={0.4}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-card border border-2 border-black p-6 rounded-xl lg:col-span-2">
          <h2 className="text-lg font-semibold text-on-surface mb-4">Revenue Overview</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData || []}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                <XAxis dataKey="date" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#F3F4F6' }}
                  itemStyle={{ color: '#F3F4F6' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#3B82F6" fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card border border-2 border-black p-6 rounded-xl">
          <h2 className="text-lg font-semibold text-on-surface mb-4">Orders by Status</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={orderStatusDistribution || []}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  nameKey="name"
                >
                  {(orderStatusDistribution || []).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151' }}
                  itemStyle={{ color: '#F3F4F6' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mt-2">
            {(orderStatusDistribution || []).map((entry, index) => (
              <div key={entry.name} className="flex items-center text-xs text-on-surface-variant">
                <span className="w-3 h-3 rounded-full mr-1" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                {entry.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-card border border-2 border-black p-6 rounded-xl lg:col-span-2 overflow-x-auto">
          <h2 className="text-lg font-semibold text-on-surface mb-4">Recent Orders</h2>
          <table className="admin-table w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-2 border-black text-on-surface-variant text-sm">
                <th className="pb-3 px-4 font-medium">Order ID</th>
                <th className="pb-3 px-4 font-medium">Customer</th>
                <th className="pb-3 px-4 font-medium">Amount</th>
                <th className="pb-3 px-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {(recentOrders || []).map(order => (
                <tr key={order._id} className="border-b border-2 border-black hover:bg-white/50">
                  <td className="py-3 px-4 text-sm text-primary-400">#{order._id.substring(0, 8)}</td>
                  <td className="py-3 px-4 text-sm text-on-surface">{order.user?.name || 'Unknown'}</td>
                  <td className="py-3 px-4 text-sm text-on-surface">₹{order.totalAmount}</td>
                  <td className="py-3 px-4">
                    <span className={`badge ${
                      order.status === 'Delivered' ? 'badge-success text-success-500 bg-success-500/10' : 
                      order.status === 'Pending' ? 'badge-warning text-warning-500 bg-warning-500/10' : 
                      'badge-primary text-primary-500 bg-primary-500/10'
                    } px-2 py-1 rounded-full text-xs`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
              {(!recentOrders || recentOrders.length === 0) && (
                <tr>
                  <td colSpan="4" className="py-4 text-center text-on-surface-variant text-sm">No recent orders</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="glass-card border border-2 border-black p-6 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-on-surface">Low Stock Alerts</h2>
            <HiOutlineExclamationTriangle className="text-warning-500 w-5 h-5" />
          </div>
          <div className="space-y-4">
            {(lowStockAlerts || []).map(product => (
              <div key={product._id} className="flex justify-between items-center p-3 bg-surface rounded-lg border border-2 border-black">
                <div className="flex items-center space-x-3">
                  <img 
                    src={product.images?.[0] ? (product.images[0].startsWith('http') ? product.images[0] : `http://localhost:3001${product.images[0]}`) : 'https://via.placeholder.com/40x40?text=No+Image'} 
                    alt={product.name} 
                    className="w-10 h-10 rounded object-cover"
                  />
                  <div>
                    <p className="text-sm font-medium text-on-surface truncate max-w-[120px]">{product.name}</p>
                    <p className="text-xs text-on-surface-variant">SKU: {product.sku}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`text-sm font-bold ${product.stock === 0 ? 'text-danger-500' : 'text-warning-500'}`}>
                    {product.stock} left
                  </span>
                </div>
              </div>
            ))}
            {(!lowStockAlerts || lowStockAlerts.length === 0) && (
              <p className="text-center text-on-surface-variant text-sm py-4">All products are well stocked.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
