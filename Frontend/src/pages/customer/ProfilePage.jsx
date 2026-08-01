import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';
import { HiOutlineUser, HiOutlineEnvelope, HiOutlinePhone, HiCamera, HiLockClosed } from 'react-icons/hi2';
import authService from '../../services/authService';
import useAuthStore from '../../store/authStore';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import PageBanner from '../../components/common/PageBanner';

import profileIllustration from '../../assets/illustrations/profile_illustration.jpg';

const ProfilePage = () => {
  const { user, updateUser } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  
  const { register: registerProfile, handleSubmit: handleProfileSubmit, reset, formState: { errors: profileErrors, isSubmitting: isProfileSubmitting } } = useForm();
  const { register: registerPassword, handleSubmit: handlePasswordSubmit, watch, reset: resetPassword, formState: { errors: passwordErrors, isSubmitting: isPasswordSubmitting } } = useForm();

  const newPassword = watch("newPassword");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await authService.getProfile();
        reset({
          name: response.data.name || user?.name || '',
          email: response.data.email || user?.email || '',
          phone: response.data.phone || user?.phone || ''
        });
      } catch (error) {
        toast.error('Failed to load profile details');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [reset, user]);

  const onProfileSave = async (data) => {
    try {
      const response = await authService.updateProfile(data);
      updateUser(response.data);
      toast.success('Profile updated successfully');
      setIsEditing(false);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    }
  };

  const onPasswordChange = async (data) => {
    try {
      await authService.updateProfile({ 
        currentPassword: data.currentPassword, 
        newPassword: data.newPassword 
      });
      toast.success('Password changed successfully');
      resetPassword();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to change password');
    }
  };

  if (loading) return <div className="page-container flex justify-center py-20"><LoadingSpinner /></div>;

  const initials = user?.name ? user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'U';

  return (
    <div className="page-container py-8 max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
        <PageBanner 
          title="My Profile"
          description="Manage your account settings and set e-mail preferences."
          illustration={profileIllustration}
          backgroundColor="bg-yellow-400"
          textColor="text-black"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Profile Overview Card */}
          <div className="glass-card p-6 rounded-2xl flex flex-col items-center text-center space-y-4">
            <div className="relative group">
              <div className="w-24 h-24 rounded-full bg-primary-600 flex items-center justify-center text-3xl font-bold text-on-surface overflow-hidden shadow-lg border-2 border-2 border-black">
                {user?.avatar ? (
                  <img src={user.avatar.startsWith('http') ? user.avatar : `http://localhost:3001${user.avatar}`} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <span>{initials}</span>
                )}
              </div>
              <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full border border-2 border-black text-gray-300 hover:text-on-surface hover:bg-surface-container transition-colors">
                <HiCamera className="w-4 h-4" />
              </button>
            </div>
            <div>
              <h3 className="text-xl font-bold text-on-surface">{user?.name}</h3>
              <p className="text-gray-400 text-sm">{user?.email}</p>
            </div>
            <div className="w-full pt-4 border-t border-2 border-black mt-4">
              <div className="flex justify-between text-sm text-gray-400 mb-2">
                <span>Account Status</span>
                <span className="text-green-400">Active</span>
              </div>
            </div>
          </div>

          {/* Profile Details Form */}
          <div className="md:col-span-2 space-y-8">
            <div className="glass-card p-6 rounded-2xl">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-on-surface flex items-center">
                  <HiOutlineUser className="mr-2 text-primary-400" />
                  Personal Information
                </h2>
                <button 
                  onClick={() => setIsEditing(!isEditing)}
                  className="text-primary-400 hover:text-primary-300 text-sm font-medium"
                >
                  {isEditing ? 'Cancel' : 'Edit'}
                </button>
              </div>

              <form onSubmit={handleProfileSubmit(onProfileSave)} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
                    <input
                      type="text"
                      disabled={!isEditing}
                      {...registerProfile('name', { required: 'Name is required' })}
                      className={`input-field w-full disabled:opacity-50 disabled:bg-white ${profileErrors.name ? 'border-red-500' : ''}`}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Email</label>
                    <input
                      type="email"
                      disabled={!isEditing}
                      {...registerProfile('email', { required: 'Email is required' })}
                      className={`input-field w-full disabled:opacity-50 disabled:bg-white ${profileErrors.email ? 'border-red-500' : ''}`}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-400 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      disabled={!isEditing}
                      {...registerProfile('phone')}
                      className="input-field w-full disabled:opacity-50 disabled:bg-white"
                    />
                  </div>
                </div>
                {isEditing && (
                  <div className="flex justify-end mt-4">
                    <button type="submit" disabled={isProfileSubmitting} className="btn-primary">
                      {isProfileSubmitting ? 'Saving...' : 'Save Changes'}
                    </button>
                  </div>
                )}
              </form>
            </div>

            {/* Change Password */}
            <div className="glass-card p-6 rounded-2xl">
              <h2 className="text-lg font-bold text-on-surface flex items-center mb-6">
                <HiLockClosed className="mr-2 text-primary-400" />
                Security
              </h2>
              <form onSubmit={handlePasswordSubmit(onPasswordChange)} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Current Password</label>
                  <input
                    type="password"
                    {...registerPassword('currentPassword', { required: 'Current password is required' })}
                    className={`input-field w-full ${passwordErrors.currentPassword ? 'border-red-500' : ''}`}
                  />
                  {passwordErrors.currentPassword && <p className="mt-1 text-xs text-red-500">{passwordErrors.currentPassword.message}</p>}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">New Password</label>
                    <input
                      type="password"
                      {...registerPassword('newPassword', { 
                        required: 'New password is required',
                        minLength: { value: 6, message: 'Min 6 characters' }
                      })}
                      className={`input-field w-full ${passwordErrors.newPassword ? 'border-red-500' : ''}`}
                    />
                    {passwordErrors.newPassword && <p className="mt-1 text-xs text-red-500">{passwordErrors.newPassword.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Confirm New Password</label>
                    <input
                      type="password"
                      {...registerPassword('confirmNewPassword', { 
                        required: 'Please confirm password',
                        validate: value => value === newPassword || 'Passwords do not match'
                      })}
                      className={`input-field w-full ${passwordErrors.confirmNewPassword ? 'border-red-500' : ''}`}
                    />
                    {passwordErrors.confirmNewPassword && <p className="mt-1 text-xs text-red-500">{passwordErrors.confirmNewPassword.message}</p>}
                  </div>
                </div>
                <div className="flex justify-end mt-4">
                  <button type="submit" disabled={isPasswordSubmitting} className="btn-secondary">
                    {isPasswordSubmitting ? 'Updating...' : 'Update Password'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProfilePage;
