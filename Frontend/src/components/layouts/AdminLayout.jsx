import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  HiOutlineChartBarSquare, HiOutlineCube, HiOutlineTag, HiOutlineClipboardDocumentList,
  HiOutlineUsers, HiOutlineArchiveBox, HiOutlineTicket, HiOutlinePhoto,
  HiOutlineChatBubbleLeftRight, HiOutlineChartPie, HiOutlineShieldCheck,
  HiOutlineCog6Tooth, HiOutlineUser, HiOutlineArrowRightOnRectangle, HiOutlineBars3,
  HiOutlineXMark
} from 'react-icons/hi2';
import useAuthStore from '../../store/authStore';

const sidebarItems = [
  { path: '/admin', icon: HiOutlineChartBarSquare, label: 'Dashboard', exact: true },
  { path: '/admin/products', icon: HiOutlineCube, label: 'Products' },
  { path: '/admin/categories', icon: HiOutlineTag, label: 'Categories' },
  { path: '/admin/orders', icon: HiOutlineClipboardDocumentList, label: 'Orders' },
  { path: '/admin/customers', icon: HiOutlineUsers, label: 'Customers' },
  { path: '/admin/inventory', icon: HiOutlineArchiveBox, label: 'Inventory' },
  { path: '/admin/coupons', icon: HiOutlineTicket, label: 'Coupons' },
  { path: '/admin/banners', icon: HiOutlinePhoto, label: 'Banners' },
  { path: '/admin/reviews', icon: HiOutlineChatBubbleLeftRight, label: 'Reviews' },
  { path: '/admin/reports', icon: HiOutlineChartPie, label: 'Reports' },
  { path: '/admin/users', icon: HiOutlineShieldCheck, label: 'User Roles' },
  { path: '/admin/settings', icon: HiOutlineCog6Tooth, label: 'Settings' },
  { path: '/admin/profile', icon: HiOutlineUser, label: 'Profile' },
];

export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (path, exact) => {
    if (exact) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-surface border-r border-2 border-black flex flex-col transform transition-transform lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-2 border-black">
          <Link to="/admin" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-on-surface font-bold text-sm">SC</span>
            </div>
            <span className="text-sm font-bold text-on-surface">Admin Panel</span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 text-on-surface-variant hover:text-on-surface">
            <HiOutlineXMark className="w-5 h-5" />
          </button>
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path, item.exact);
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? 'bg-primary-600/20 text-primary-400 border border-primary-500/20'
                    : 'text-on-surface-variant hover:bg-white/50 hover:text-on-surface-variant'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* User */}
        <div className="p-3 border-t border-2 border-black">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-purple-600 rounded-full flex items-center justify-center shrink-0">
              <span className="text-on-surface text-xs font-bold">{user?.name?.[0]?.toUpperCase()}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-on-surface truncate">{user?.name}</p>
              <p className="text-xs text-on-surface-variant truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2.5 mt-1 rounded-xl text-sm text-red-400 hover:bg-white/50 transition-colors"
          >
            <HiOutlineArrowRightOnRectangle className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-16 bg-surface/80 backdrop-blur-xl border-b border-2 border-black flex items-center justify-between px-4 lg:px-6 sticky top-0 z-30">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-surface-container/50 text-on-surface-variant">
            <HiOutlineBars3 className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-4">
            <Link to="/" className="text-sm text-on-surface-variant hover:text-primary-400 transition-colors">← View Store</Link>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-on-surface-variant">Welcome, <span className="text-on-surface font-medium">{user?.name}</span></span>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 lg:p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
