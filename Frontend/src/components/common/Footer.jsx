import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-2 border-black mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-on-surface font-bold text-sm">SC</span>
              </div>
              <span className="text-lg font-bold text-on-surface">Studio<span className="gradient-text">Commerce</span></span>
            </Link>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
              Premium custom clothing and fabric design platform. Create unique designs with our advanced tools.
            </p>
            <div className="flex gap-3">
              {['Twitter', 'Instagram', 'Facebook'].map((s) => (
                <a key={s} href="#" className="w-9 h-9 rounded-lg bg-white/50 border border-2 border-black flex items-center justify-center text-on-surface-variant hover:text-primary-400 hover:border-primary-500/30 transition-all text-xs font-medium">
                  {s[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-on-surface font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { to: '/shop', label: 'Shop All' },
                { to: '/categories', label: 'Categories' },
                { to: '/about', label: 'About Us' },
                { to: '/contact', label: 'Contact Us' },
                { to: '/faq', label: 'FAQ' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-on-surface-variant hover:text-primary-400 text-sm transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-on-surface font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2.5">
              {[
                { to: '/orders', label: 'Track Order' },
                { to: '/return-policy', label: 'Returns & Refunds' },
                { to: '/shipping-policy', label: 'Shipping Info' },
                { to: '/privacy-policy', label: 'Privacy Policy' },
                { to: '/terms', label: 'Terms & Conditions' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-on-surface-variant hover:text-primary-400 text-sm transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-on-surface font-semibold mb-4">Stay Updated</h4>
            <p className="text-on-surface-variant text-sm mb-4">Subscribe to get special offers and updates.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 bg-white/50 border border-2 border-black rounded-lg text-sm text-on-surface-variant placeholder-on-surface-variant focus:outline-none focus:border-primary-500/50"
              />
              <button className="btn-primary !py-2 !px-4 text-sm">Join</button>
            </div>
          </div>
        </div>

        <div className="border-t border-2 border-black mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-on-surface-variant text-sm">© 2026 StudioCommerce. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="text-on-surface-variant text-xs">We accept:</span>
            {['Visa', 'MC', 'UPI', 'COD'].map((m) => (
              <span key={m} className="text-xs text-on-surface-variant bg-white/50 px-2 py-1 rounded">{m}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
