import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  HiOutlineShoppingBag, HiOutlineHeart, HiOutlineBell, HiOutlineUser,
  HiOutlineMagnifyingGlass, HiOutlineBars3, HiOutlineXMark, HiOutlineArrowRightOnRectangle,
  HiOutlineCog6Tooth, HiOutlineClipboardDocumentList, HiOutlineMapPin
} from 'react-icons/hi2';
import useAuthStore from '../../store/authStore';
import useCartStore from '../../store/cartStore';

export default function Navbar() {
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuthStore();
  const getItemCount = useCartStore((s) => s.getItemCount);
  const [search, setSearch] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/search?q=${encodeURIComponent(search.trim())}`);
      setSearch('');
    }
  };

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    navigate('/');
  };

  const cartCount = getItemCount();

  return (
    <nav className="sticky top-0 z-40 bg-white border-b-4 border-black shadow-brutal-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-on-surface font-bold text-sm">SC</span>
            </div>
            <span className="text-lg font-bold text-on-surface hidden sm:block">
              Studio<span className="gradient-text">Commerce</span>
            </span>
          </Link>

          {/* Nav Links - Desktop */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <Link to="/" className="font-label font-bold text-xs uppercase tracking-wider text-on-surface hover:text-primary transition-colors">Home</Link>
            <Link to="/shop" className="font-label font-bold text-xs uppercase tracking-wider text-on-surface hover:text-primary transition-colors">Shop</Link>
            <Link to="/designer" className="font-label font-bold text-xs uppercase tracking-wider text-on-surface hover:text-primary transition-colors">Designer</Link>
            <Link to="/categories" className="font-label font-bold text-xs uppercase tracking-wider text-on-surface hover:text-primary transition-colors">Categories</Link>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden xl:flex items-center flex-1 max-w-xs mx-6">
            <div className="relative w-full">
              <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-black rounded-xl text-sm font-bold text-on-surface placeholder-on-surface-variant focus:outline-none focus:border-primary focus:shadow-[4px_4px_0px_0px_rgba(46,204,113,1)] transition-all"
              />
            </div>
          </form>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <Link to="/wishlist" className="relative p-2.5 rounded-xl border-2 border-transparent hover:border-black hover:bg-surface hover:shadow-brutal-sm text-on-surface transition-all">
              <HiOutlineHeart className="w-6 h-6" />
            </Link>

            <Link to="/cart" className="relative p-2.5 rounded-xl border-2 border-transparent hover:border-black hover:bg-surface hover:shadow-brutal-sm text-on-surface transition-all">
              <HiOutlineShoppingBag className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 bg-primary-500 text-on-surface text-[10px] font-bold rounded-full flex items-center justify-center min-w-[18px] h-[18px]">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </Link>

            {isAuthenticated && (
              <Link to="/notifications" className="relative p-2.5 rounded-xl border-2 border-transparent hover:border-black hover:bg-surface hover:shadow-brutal-sm text-on-surface transition-all">
                <HiOutlineBell className="w-6 h-6" />
              </Link>
            )}

            {/* Profile / Auth */}
            {isAuthenticated ? (
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 p-1.5 rounded-xl border-2 border-transparent hover:border-black hover:bg-surface hover:shadow-brutal-sm transition-all"
                >
                  <div className="w-9 h-9 bg-primary border-2 border-black rounded-full flex items-center justify-center shadow-brutal-sm">
                    <span className="text-black text-sm font-black">{user?.name?.[0]?.toUpperCase() || 'U'}</span>
                  </div>
                </button>

                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-56 glass-card py-2 animate-slide-down">
                    <div className="px-4 py-2 border-b border-2 border-black">
                      <p className="text-sm font-medium text-on-surface">{user?.name}</p>
                      <p className="text-xs text-on-surface-variant">{user?.email}</p>
                    </div>
                    <Link to="/profile" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-on-surface-variant hover:bg-surface-container/50 hover:text-on-surface transition-colors">
                      <HiOutlineUser className="w-4 h-4" /> My Profile
                    </Link>
                    <Link to="/orders" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-on-surface-variant hover:bg-surface-container/50 hover:text-on-surface transition-colors">
                      <HiOutlineClipboardDocumentList className="w-4 h-4" /> My Orders
                    </Link>
                    <Link to="/addresses" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-on-surface-variant hover:bg-surface-container/50 hover:text-on-surface transition-colors">
                      <HiOutlineMapPin className="w-4 h-4" /> Addresses
                    </Link>
                    {user?.role === 'admin' && (
                      <Link to="/admin" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-on-surface-variant hover:bg-surface-container/50 hover:text-on-surface transition-colors">
                        <HiOutlineCog6Tooth className="w-4 h-4" /> Admin Panel
                      </Link>
                    )}
                    <div className="border-t border-2 border-black mt-1 pt-1">
                      <button onClick={handleLogout} className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-400 hover:bg-surface-container/50 transition-colors">
                        <HiOutlineArrowRightOnRectangle className="w-4 h-4" /> Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="btn-primary text-sm !py-2 !px-4">
                Sign In
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-surface-container/50 text-on-surface-variant"
            >
              {mobileMenuOpen ? <HiOutlineXMark className="w-5 h-5" /> : <HiOutlineBars3 className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-2 border-black bg-white/95 backdrop-blur-xl animate-slide-down">
          <form onSubmit={handleSearch} className="p-4">
            <div className="relative">
              <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white/50 border border-2 border-black rounded-xl text-sm text-on-surface-variant placeholder-on-surface-variant focus:outline-none focus:border-primary-500/50"
              />
            </div>
          </form>
          <div className="px-4 pb-4 space-y-1">
            {['/', '/shop', '/categories', '/about', '/contact'].map((path, i) => (
              <Link
                key={path}
                to={path}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 px-3 rounded-lg text-on-surface-variant hover:bg-surface-container/50 hover:text-on-surface text-sm font-medium transition-colors"
              >
                {['Home', 'Shop', 'Categories', 'About', 'Contact'][i]}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
