import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';
import { HiCog6Tooth, HiEnvelope, HiTruck, HiBanknotes } from 'react-icons/hi2';

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('store');
  const { register: registerStore, handleSubmit: handleStoreSubmit, reset: resetStore } = useForm();
  const { register: registerEmail, handleSubmit: handleEmailSubmit, reset: resetEmail } = useForm();
  const { register: registerShipping, handleSubmit: handleShippingSubmit, reset: resetShipping } = useForm();
  const { register: registerTax, handleSubmit: handleTaxSubmit, reset: resetTax } = useForm();

  // Load from local storage initially
  useEffect(() => {
    const defaultSettings = {
      store: { name: 'Vetri Store', tagline: 'Premium Ecommerce', currency: 'INR', logoUrl: '' },
      email: { orderConf: true, shipUpdate: true, promos: false },
      shipping: { freeThreshold: 1000, defaultCost: 50, estDays: '3-5' },
      tax: { rate: 18, included: true }
    };

    const savedSettings = JSON.parse(localStorage.getItem('adminSettings')) || defaultSettings;
    resetStore(savedSettings.store);
    resetEmail(savedSettings.email);
    resetShipping(savedSettings.shipping);
    resetTax(savedSettings.tax);
  }, [resetStore, resetEmail, resetShipping, resetTax]);

  const saveSettings = (section, data) => {
    const existingSettings = JSON.parse(localStorage.getItem('adminSettings')) || {};
    const updatedSettings = { ...existingSettings, [section]: data };
    localStorage.setItem('adminSettings', JSON.stringify(updatedSettings));
    toast.success(`${section.charAt(0).toUpperCase() + section.slice(1)} settings saved`);
  };

  const tabs = [
    { id: 'store', label: 'Store Settings', icon: HiCog6Tooth },
    { id: 'email', label: 'Email Notifications', icon: HiEnvelope },
    { id: 'shipping', label: 'Shipping', icon: HiTruck },
    { id: 'tax', label: 'Tax Settings', icon: HiBanknotes },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="page-container max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="section-heading text-3xl font-bold gradient-text">System Settings</h1>
        <p className="text-on-surface-variant mt-2">Configure global application parameters</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Tabs */}
        <div className="w-full md:w-64 flex flex-col gap-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === tab.id 
                ? 'bg-primary-600/10 text-primary-400 border border-primary-500/30' 
                : 'text-on-surface-variant hover:bg-white hover:text-on-surface'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 glass-card p-6 md:p-8">
          {activeTab === 'store' && (
            <motion.form initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={handleStoreSubmit((d) => saveSettings('store', d))} className="space-y-6">
              <h2 className="text-xl font-bold border-b border-2 border-black pb-4">Store Configuration</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-1">Store Name</label>
                  <input type="text" {...registerStore('name')} className="input-field w-full" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-1">Tagline</label>
                  <input type="text" {...registerStore('tagline')} className="input-field w-full" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-1">Logo URL</label>
                  <input type="text" {...registerStore('logoUrl')} className="input-field w-full" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-1">Currency</label>
                  <select {...registerStore('currency')} className="input-field w-full bg-surface">
                    <option value="INR">INR (₹)</option>
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end pt-4"><button type="submit" className="btn-primary">Save Changes</button></div>
            </motion.form>
          )}

          {activeTab === 'email' && (
            <motion.form initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={handleEmailSubmit((d) => saveSettings('email', d))} className="space-y-6">
              <h2 className="text-xl font-bold border-b border-2 border-black pb-4">Email Notifications</h2>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-on-surface">Order Confirmations</h4>
                    <p className="text-sm text-on-surface-variant">Send receipt to customers when they place an order.</p>
                  </div>
                  <input type="checkbox" {...registerEmail('orderConf')} className="w-5 h-5 rounded bg-white border-dark-600 text-primary-500" />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-on-surface">Shipping Updates</h4>
                    <p className="text-sm text-on-surface-variant">Notify customers when order status changes to shipped.</p>
                  </div>
                  <input type="checkbox" {...registerEmail('shipUpdate')} className="w-5 h-5 rounded bg-white border-dark-600 text-primary-500" />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-on-surface">Promotional Emails</h4>
                    <p className="text-sm text-on-surface-variant">Allow sending marketing emails to all registered users.</p>
                  </div>
                  <input type="checkbox" {...registerEmail('promos')} className="w-5 h-5 rounded bg-white border-dark-600 text-primary-500" />
                </div>
              </div>
              <div className="flex justify-end pt-4"><button type="submit" className="btn-primary">Save Changes</button></div>
            </motion.form>
          )}

          {activeTab === 'shipping' && (
            <motion.form initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={handleShippingSubmit((d) => saveSettings('shipping', d))} className="space-y-6">
              <h2 className="text-xl font-bold border-b border-2 border-black pb-4">Shipping Configuration</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-1">Free Shipping Threshold (₹)</label>
                  <input type="number" {...registerShipping('freeThreshold')} className="input-field w-full" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-1">Default Shipping Cost (₹)</label>
                  <input type="number" {...registerShipping('defaultCost')} className="input-field w-full" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-1">Estimated Delivery Days</label>
                  <input type="text" {...registerShipping('estDays')} placeholder="e.g. 3-5" className="input-field w-full" />
                </div>
              </div>
              <div className="flex justify-end pt-4"><button type="submit" className="btn-primary">Save Changes</button></div>
            </motion.form>
          )}

          {activeTab === 'tax' && (
            <motion.form initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={handleTaxSubmit((d) => saveSettings('tax', d))} className="space-y-6">
              <h2 className="text-xl font-bold border-b border-2 border-black pb-4">Tax Rules</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-1">Tax Rate (%)</label>
                  <input type="number" step="0.1" {...registerTax('rate')} className="input-field w-full" />
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <input type="checkbox" id="taxIncl" {...registerTax('included')} className="w-5 h-5 rounded bg-white border-dark-600 text-primary-500" />
                  <label htmlFor="taxIncl" className="font-medium text-on-surface">Prices include tax</label>
                </div>
              </div>
              <div className="flex justify-end pt-4"><button type="submit" className="btn-primary">Save Changes</button></div>
            </motion.form>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default SettingsPage;
