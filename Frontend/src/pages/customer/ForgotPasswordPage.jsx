import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';
import { HiOutlineEnvelope, HiArrowLeft } from 'react-icons/hi2';
import authService from '../../services/authService';

const ForgotPasswordPage = () => {
  const [isSuccess, setIsSuccess] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data) => {
    try {
      await authService.forgotPassword(data.email);
      setIsSuccess(true);
      toast.success('Reset link sent to your email.');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send reset link. Please try again.');
    }
  };

  return (
    <div className="page-container flex items-center justify-center min-h-[calc(100vh-200px)]">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card w-full max-w-md p-8 rounded-2xl"
      >
        <Link to="/login" className="inline-flex items-center text-sm text-gray-400 hover:text-primary-400 mb-6 transition-colors">
          <HiArrowLeft className="mr-2 h-4 w-4" />
          Back to login
        </Link>

        {isSuccess ? (
          <div className="text-center py-6">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-primary-900/50 mb-6">
              <HiOutlineEnvelope className="h-8 w-8 text-primary-400" />
            </div>
            <h2 className="text-2xl font-bold text-on-surface mb-2">Check your email</h2>
            <p className="text-gray-400 mb-6">
              We've sent a password reset link to your email address. Please check your inbox.
            </p>
            <button 
              onClick={() => setIsSuccess(false)}
              className="text-primary-400 hover:text-primary-300 font-medium"
            >
              Try another email
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-3xl font-bold gradient-text mb-2">Reset Password</h2>
            <p className="text-gray-400 mb-6 text-sm">
              Enter your email address and we'll send you a link to reset your password.
            </p>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <HiOutlineEnvelope className="h-5 w-5 text-gray-500" />
                  </div>
                  <input
                    type="email"
                    {...register('email', { 
                      required: 'Email is required',
                      pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
                    })}
                    className={`input-field w-full pl-10 ${errors.email ? 'border-red-500' : ''}`}
                    placeholder="you@example.com"
                  />
                </div>
                {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full py-2.5 flex justify-center mt-6"
              >
                {isSubmitting ? 'Sending link...' : 'Send Reset Link'}
              </button>
            </form>
          </>
        )}
      </motion.div>
    </div>
  );
};

export default ForgotPasswordPage;
