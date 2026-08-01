import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';
import { HiPlus, HiPencil, HiTrash, HiXMark } from 'react-icons/hi2';
import { format } from 'date-fns';
import couponService from '../../services/couponService';

const CouponManagementPage = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState(null);

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

  useEffect(() => {
    fetchCoupons();
  }, []);

  const fetchCoupons = async () => {
    try {
      setLoading(true);
      const { data } = await couponService.getAll();
      setCoupons(data || []);
    } catch (error) {
      toast.error('Failed to fetch coupons');
    } finally {
      setLoading(false);
    }
  };

  const openModal = (coupon = null) => {
    setEditingCoupon(coupon);
    if (coupon) {
      setValue('code', coupon.code);
      setValue('discountType', coupon.discountType);
      setValue('discountValue', coupon.discountValue);
      setValue('minOrderAmount', coupon.minOrderAmount);
      setValue('maxUses', coupon.maxUses);
      const isDateValid = coupon.expiresAt && !isNaN(new Date(coupon.expiresAt).getTime());
      setValue('expiresAt', isDateValid ? format(new Date(coupon.expiresAt), 'yyyy-MM-dd') : '');
      setValue('isActive', coupon.isActive);
    } else {
      reset({ discountType: 'percentage', isActive: true, expiresAt: '' });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingCoupon(null);
    reset();
  };

  const onSubmit = async (formData) => {
    try {
      formData.code = formData.code.toUpperCase();
      if (editingCoupon) {
        await couponService.update(editingCoupon._id, formData);
        toast.success('Coupon updated successfully');
      } else {
        await couponService.create(formData);
        toast.success('Coupon created successfully');
      }
      closeModal();
      fetchCoupons();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save coupon');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this coupon?')) return;
    try {
      await couponService.delete(id);
      toast.success('Coupon deleted');
      fetchCoupons();
    } catch (error) {
      toast.error('Failed to delete coupon');
    }
  };

  const safeFormatDate = (dateVal, pattern = 'MMM dd, yyyy') => {
    if (!dateVal) return 'No Expiry';
    const d = new Date(dateVal);
    if (isNaN(d.getTime())) return 'No Expiry';
    return format(d, pattern);
  };

  const getStatusBadge = (coupon) => {
    const now = new Date();
    const expiry = coupon.expiresAt ? new Date(coupon.expiresAt) : null;
    if (!coupon.isActive) return <span className="badge badge-danger">Inactive</span>;
    if (expiry && !isNaN(expiry.getTime()) && expiry < now) return <span className="badge badge-danger">Expired</span>;
    if (coupon.usedCount >= coupon.maxUses) return <span className="badge badge-warning">Depleted</span>;
    return <span className="badge badge-success">Active</span>;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="page-container"
    >
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="section-heading text-3xl font-bold gradient-text">Coupon Management</h1>
          <p className="text-on-surface-variant mt-2">Create and manage discount codes</p>
        </div>
        <button className="btn-primary flex items-center gap-2" onClick={() => openModal()}>
          <HiPlus className="w-5 h-5" /> Add Coupon
        </button>
      </div>

      <div className="glass-card overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-on-surface-variant">Loading coupons...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="admin-table w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/50 border-b border-2 border-black">
                  <th className="p-4 font-semibold text-on-surface-variant">Code</th>
                  <th className="p-4 font-semibold text-on-surface-variant">Type & Value</th>
                  <th className="p-4 font-semibold text-on-surface-variant">Min Order</th>
                  <th className="p-4 font-semibold text-on-surface-variant">Uses</th>
                  <th className="p-4 font-semibold text-on-surface-variant">Expiry</th>
                  <th className="p-4 font-semibold text-on-surface-variant">Status</th>
                  <th className="p-4 font-semibold text-on-surface-variant text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {coupons.map((coupon) => (
                  <tr key={coupon._id} className="border-b border-2 border-black hover:bg-white/30 transition-colors">
                    <td className="p-4 font-mono font-bold text-primary-400">{coupon.code}</td>
                    <td className="p-4">
                      {coupon.discountType === 'percentage' ? `${coupon.discountValue}%` : `₹${coupon.discountValue}`}
                    </td>
                    <td className="p-4">₹{coupon.minOrderAmount}</td>
                    <td className="p-4 text-on-surface-variant">
                      <span className="text-on-surface-variant">{coupon.usedCount}</span> / {coupon.maxUses}
                    </td>
                    <td className="p-4">{safeFormatDate(coupon.expiresAt)}</td>
                    <td className="p-4">{getStatusBadge(coupon)}</td>
                    <td className="p-4 flex justify-end gap-2">
                      <button onClick={() => openModal(coupon)} className="p-2 text-on-surface-variant hover:text-primary-400 transition-colors">
                        <HiPencil className="w-5 h-5" />
                      </button>
                      <button onClick={() => handleDelete(coupon._id)} className="p-2 text-on-surface-variant hover:text-red-400 transition-colors">
                        <HiTrash className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
                {coupons.length === 0 && (
                  <tr>
                    <td colSpan="7" className="p-8 text-center text-on-surface-variant">No coupons found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass-card w-full max-w-lg p-6 relative"
          >
            <button onClick={closeModal} className="absolute top-4 right-4 text-on-surface-variant hover:text-on-surface">
              <HiXMark className="w-6 h-6" />
            </button>
            <h2 className="text-xl font-bold mb-6">{editingCoupon ? 'Edit Coupon' : 'Add Coupon'}</h2>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-on-surface-variant mb-1">Coupon Code</label>
                <input
                  type="text"
                  {...register('code', { required: 'Code is required' })}
                  className="input-field w-full uppercase"
                  placeholder="e.g. SUMMER50"
                />
                {errors.code && <span className="text-red-400 text-xs mt-1">{errors.code.message}</span>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-1">Discount Type</label>
                  <select {...register('discountType')} className="input-field w-full bg-surface">
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Amount (₹)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-1">Discount Value</label>
                  <input
                    type="number"
                    {...register('discountValue', { required: 'Value is required', min: 1 })}
                    className="input-field w-full"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-1">Min Order (₹)</label>
                  <input
                    type="number"
                    {...register('minOrderAmount', { required: true, min: 0 })}
                    className="input-field w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-1">Max Uses</label>
                  <input
                    type="number"
                    {...register('maxUses', { required: true, min: 1 })}
                    className="input-field w-full"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-on-surface-variant mb-1">Expiry Date</label>
                <input
                  type="date"
                  {...register('expiresAt', { required: 'Expiry date is required' })}
                  className="input-field w-full"
                />
              </div>

              <div className="flex items-center gap-2 mt-4">
                <input type="checkbox" id="isActive" {...register('isActive')} className="w-4 h-4 rounded bg-white border-dark-600 text-primary-500 focus:ring-primary-500 focus:ring-offset-dark-900" />
                <label htmlFor="isActive" className="text-sm font-medium text-on-surface-variant">Is Active</label>
              </div>

              <div className="flex justify-end gap-3 mt-8">
                <button type="button" onClick={closeModal} className="btn-ghost">Cancel</button>
                <button type="submit" className="btn-primary">{editingCoupon ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};

export default CouponManagementPage;
