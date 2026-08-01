import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';
import { HiUserCircle, HiKey, HiClock } from 'react-icons/hi2';
import authService from '../../services/authService';
import useAuthStore from '../../store/authStore';

const AdminProfilePage = () => {
  const { user, updateUser } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');

  const { register: registerProfile, handleSubmit: handleProfileSubmit, reset: resetProfile } = useForm();
  const { register: registerPassword, handleSubmit: handlePasswordSubmit, reset: resetPassword, formState: { errors } } = useForm();

  useEffect(() => {
    if (user) {
      resetProfile({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || ''
      });
    }
  }, [user, resetProfile]);

  const onProfileSubmit = async (data) => {
    try {
      setLoading(true);
      const res = await authService.updateProfile(data);
      updateUser(res.data?.user || data); // Update store
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const onPasswordSubmit = async (data) => {
    if (data.newPassword !== data.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }
    try {
      setLoading(true);
      // Assuming updateProfile handles password change if provided or a separate endpoint
      await authService.updateProfile({ 
        currentPassword: data.currentPassword, 
        password: data.newPassword 
      });
      toast.success('Password changed successfully');
      resetPassword();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  const getInitials = (name) => {
    if (!name) return 'A';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="page-container max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="section-heading text-3xl font-bold gradient-text">Admin Profile</h1>
        <p className="text-on-surface-variant mt-2">Manage your personal account settings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <div className="glass-card p-6 flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-3xl font-bold text-on-surface mb-4 shadow-lg shadow-primary-500/20">
              {getInitials(user?.name)}
            </div>
            <h2 className="text-xl font-bold text-on-surface mb-1">{user?.name || 'Admin User'}</h2>
            <p className="text-on-surface-variant text-sm mb-4">{user?.email}</p>
            <div className="badge badge-primary px-3 py-1 text-xs uppercase tracking-wider">{user?.role || 'Admin'}</div>
            
            <div className="w-full border-t border-2 border-black mt-6 pt-6 flex flex-col gap-2">
              <button onClick={() => setActiveTab('profile')} className={`text-left px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${activeTab === 'profile' ? 'bg-white text-on-surface' : 'text-on-surface-variant hover:bg-white/50'}`}>
                <HiUserCircle className="w-5 h-5" /> Edit Profile
              </button>
              <button onClick={() => setActiveTab('password')} className={`text-left px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${activeTab === 'password' ? 'bg-white text-on-surface' : 'text-on-surface-variant hover:bg-white/50'}`}>
                <HiKey className="w-5 h-5" /> Change Password
              </button>
            </div>
          </div>
        </div>

        {/* Form Area */}
        <div className="lg:col-span-2">
          <div className="glass-card p-6 md:p-8">
            {activeTab === 'profile' && (
              <motion.form initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={handleProfileSubmit(onProfileSubmit)}>
                <h3 className="text-xl font-bold mb-6 pb-4 border-b border-2 border-black">Profile Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-on-surface-variant mb-1">Full Name</label>
                    <input type="text" {...registerProfile('name')} className="input-field w-full" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface-variant mb-1">Email Address</label>
                    <input type="email" {...registerProfile('email')} className="input-field w-full" disabled />
                    <p className="text-xs text-on-surface-variant mt-1">Email cannot be changed directly.</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface-variant mb-1">Phone Number</label>
                    <input type="tel" {...registerProfile('phone')} className="input-field w-full" />
                  </div>
                </div>
                <div className="mt-8 flex justify-end">
                  <button type="submit" disabled={loading} className="btn-primary min-w-[120px]">
                    {loading ? 'Saving...' : 'Save Profile'}
                  </button>
                </div>
              </motion.form>
            )}

            {activeTab === 'password' && (
              <motion.form initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={handlePasswordSubmit(onPasswordSubmit)}>
                <h3 className="text-xl font-bold mb-6 pb-4 border-b border-2 border-black">Change Password</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-on-surface-variant mb-1">Current Password</label>
                    <input type="password" {...registerPassword('currentPassword', { required: 'Required' })} className="input-field w-full" />
                    {errors.currentPassword && <span className="text-red-400 text-xs mt-1">{errors.currentPassword.message}</span>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface-variant mb-1">New Password</label>
                    <input type="password" {...registerPassword('newPassword', { required: 'Required', minLength: { value: 6, message: 'Minimum 6 chars' } })} className="input-field w-full" />
                    {errors.newPassword && <span className="text-red-400 text-xs mt-1">{errors.newPassword.message}</span>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface-variant mb-1">Confirm New Password</label>
                    <input type="password" {...registerPassword('confirmPassword', { required: 'Required' })} className="input-field w-full" />
                  </div>
                </div>
                <div className="mt-8 flex justify-end">
                  <button type="submit" disabled={loading} className="btn-primary min-w-[120px]">
                    {loading ? 'Updating...' : 'Update Password'}
                  </button>
                </div>
              </motion.form>
            )}
          </div>

          {/* Activity Log (Mocked UI snippet) */}
          <div className="glass-card p-6 mt-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <HiClock className="text-on-surface-variant" /> Recent Activity
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-dark-800">
                <div>
                  <p className="text-sm font-medium text-on-surface">Logged in from new device</p>
                  <p className="text-xs text-on-surface-variant">Chrome on Mac OS, IP: 192.168.1.1</p>
                </div>
                <span className="text-xs text-on-surface-variant">Today, 10:42 AM</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-dark-800">
                <div>
                  <p className="text-sm font-medium text-on-surface">Updated store settings</p>
                  <p className="text-xs text-on-surface-variant">Changed free shipping threshold</p>
                </div>
                <span className="text-xs text-on-surface-variant">Yesterday</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AdminProfilePage;
