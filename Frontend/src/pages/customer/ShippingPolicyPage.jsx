import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineTruck, HiOutlineGlobeAlt, HiOutlineClock } from 'react-icons/hi2';
import { Link } from 'react-router-dom';

const ShippingPolicyPage = () => {
  return (
    <div className="page-container py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-on-surface mb-4"
          >
            Shipping & Delivery
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-on-surface-variant text-lg max-w-2xl mx-auto"
          >
            Everything you need to know about how we get your favorite products from our warehouse to your doorstep.
          </motion.p>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6 rounded-2xl text-center"
          >
            <HiOutlineTruck className="w-10 h-10 mx-auto text-primary-400 mb-4" />
            <h3 className="font-semibold text-on-surface mb-2">Free Shipping</h3>
            <p className="text-on-surface-variant text-sm">On all orders over ₹999 within India.</p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-card p-6 rounded-2xl text-center"
          >
            <HiOutlineClock className="w-10 h-10 mx-auto text-primary-400 mb-4" />
            <h3 className="font-semibold text-on-surface mb-2">Fast Dispatch</h3>
            <p className="text-on-surface-variant text-sm">Orders placed before 2 PM dispatch same day.</p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6 rounded-2xl text-center"
          >
            <HiOutlineGlobeAlt className="w-10 h-10 mx-auto text-primary-400 mb-4" />
            <h3 className="font-semibold text-on-surface mb-2">Order Tracking</h3>
            <p className="text-on-surface-variant text-sm">Real-time tracking for every shipment.</p>
          </motion.div>
        </div>

        <div className="glass-card p-8 md:p-10 rounded-3xl mb-12">
          <h2 className="text-2xl font-bold text-on-surface mb-6">Shipping Rates & Estimates</h2>
          <p className="text-on-surface-variant mb-8">
            Shipping charges for your order will be calculated and displayed at checkout. Delivery delays can occasionally occur during festive seasons or adverse weather conditions.
          </p>

          <div className="overflow-x-auto mb-10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-2 border-black text-on-surface-variant">
                  <th className="py-4 px-4 font-semibold">Shipping Method</th>
                  <th className="py-4 px-4 font-semibold">Estimated Delivery Time</th>
                  <th className="py-4 px-4 font-semibold">Cost</th>
                </tr>
              </thead>
              <tbody className="text-on-surface">
                <tr className="border-b border-2 border-black/50 hover:bg-white/20">
                  <td className="py-4 px-4">Standard Shipping</td>
                  <td className="py-4 px-4 text-on-surface-variant">3-5 Business Days</td>
                  <td className="py-4 px-4">₹99 (Free over ₹999)</td>
                </tr>
                <tr className="border-b border-2 border-black/50 hover:bg-white/20">
                  <td className="py-4 px-4">Express Shipping</td>
                  <td className="py-4 px-4 text-on-surface-variant">1-2 Business Days</td>
                  <td className="py-4 px-4">₹199</td>
                </tr>
                <tr className="hover:bg-white/20">
                  <td className="py-4 px-4">Same Day Delivery<br/><span className="text-xs text-on-surface-variant">Available in select cities only</span></td>
                  <td className="py-4 px-4 text-on-surface-variant">By 9 PM today</td>
                  <td className="py-4 px-4">₹299</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="space-y-8 prose prose-invert max-w-none prose-p:text-on-surface-variant prose-headings:text-on-surface">
            <div>
              <h2 className="text-xl font-bold mb-3">Order Processing Time</h2>
              <p>
                All orders are processed within 1 to 2 business days (excluding weekends and holidays) after receiving your order confirmation email. You will receive another notification when your order has shipped.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-3">How do I check the status of my order?</h2>
              <p>
                When your order has shipped, you will receive an email notification from us which will include a tracking number you can use to check its status. Please allow 24 hours for the tracking information to become available.
              </p>
              <p>
                If you haven't received your order within the estimated delivery days of receiving your shipping confirmation email, please contact us with your name and order number.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-3">International Shipping</h2>
              <p>
                Currently, we only ship within India. We are working hard to expand our logistics network and hope to offer international shipping soon. Join our newsletter to be notified when we launch in your country.
              </p>
            </div>
          </div>
        </div>

        {/* Shipping Partners Placeholder */}
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-on-surface-variant uppercase tracking-widest mb-6">Our Delivery Partners</p>
          <div className="flex justify-center items-center gap-8 opacity-50 grayscale">
            {/* Using text as placeholders for logos */}
            <div className="text-xl font-bold text-on-surface">BlueDart</div>
            <div className="text-xl font-bold text-on-surface">Delhivery</div>
            <div className="text-xl font-bold text-on-surface">XpressBees</div>
            <div className="text-xl font-bold text-on-surface">EcomExpress</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingPolicyPage;
