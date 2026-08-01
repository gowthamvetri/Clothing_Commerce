import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { HiOutlineEnvelope, HiOutlineLockClosed, HiOutlineShieldCheck } from 'react-icons/hi2';
import authService from '../../services/authService';
import useAuthStore from '../../store/authStore';

const AdminLoginPage = () => {
  const navigate = useNavigate();
  const { setAuth, isAuthenticated, user } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  if (isAuthenticated && user?.role === 'admin') {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const response = await authService.login(data);
      const token = response.data.access_token || response.data.token;
      const userData = response.data.user;
      
      if (userData.role !== 'admin') {
        toast.error('Access denied. Administrator privileges required.');
        setIsLoading(false);
        return;
      }
      
      setAuth(userData, token);
      toast.success('Welcome back, Admin!');
      navigate('/admin/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="glass-card p-8 rounded-2xl border border-2 border-black shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-600 to-primary-400" />
          
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-primary-900/50 rounded-2xl flex items-center justify-center mb-4 border border-primary-500/30 text-primary-400">
              <HiOutlineShieldCheck className="w-10 h-10" />
            </div>
            <h1 className="text-2xl font-bold text-on-surface mb-2">Admin Portal</h1>
            <p className="text-on-surface-variant text-sm">Sign in to manage your store</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-on-surface-variant mb-2">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <HiOutlineEnvelope className="h-5 w-5 text-on-surface-variant" />
                </div>
                <input
                  type="email"
                  {...register('email', { 
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address"
                    }
                  })}
                  className="input-field w-full pl-10 bg-surface border-2 border-black text-on-surface focus:border-primary-500 focus:ring-1 focus:ring-primary-500 rounded-lg py-2.5"
                  placeholder="admin@example.com"
                />
              </div>
              {errors.email && <p className="mt-1 text-sm text-danger-500">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-on-surface-variant mb-2">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <HiOutlineLockClosed className="h-5 w-5 text-on-surface-variant" />
                </div>
                <input
                  type="password"
                  {...register('password', { required: 'Password is required' })}
                  className="input-field w-full pl-10 bg-surface border-2 border-black text-on-surface focus:border-primary-500 focus:ring-1 focus:ring-primary-500 rounded-lg py-2.5"
                  placeholder="••••••••"
                />
              </div>
              {errors.password && <p className="mt-1 text-sm text-danger-500">{errors.password.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full py-3 rounded-lg font-medium bg-primary-600 hover:bg-primary-500 text-on-surface transition-colors duration-200 flex justify-center items-center"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                'Sign In to Dashboard'
              )}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLoginPage;
