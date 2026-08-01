import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';
import { HiOutlineMapPin, HiOutlinePhone, HiOutlineUser, HiPlus, HiPencil, HiTrash, HiStar } from 'react-icons/hi2';
import addressService from '../../services/addressService';
import Modal from '../../components/common/Modal';
import EmptyState from '../../components/common/EmptyState';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const AddressBookPage = () => {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  const fetchAddresses = async () => {
    try {
      const response = await addressService.getAll();
      setAddresses(response.data || []);
    } catch (error) {
      toast.error('Failed to load addresses');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  const openAddModal = () => {
    setEditingId(null);
    reset({ name: '', phone: '', addressLine1: '', addressLine2: '', city: '', state: '', zipCode: '', country: 'India' });
    setIsModalOpen(true);
  };

  const openEditModal = (address) => {
    setEditingId(address._id);
    reset(address);
    setIsModalOpen(true);
  };

  const onSubmit = async (data) => {
    try {
      if (editingId) {
        await addressService.update(editingId, data);
        toast.success('Address updated successfully');
      } else {
        await addressService.add(data);
        toast.success('Address added successfully');
      }
      setIsModalOpen(false);
      fetchAddresses();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save address');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this address?')) {
      try {
        await addressService.delete(id);
        toast.success('Address deleted successfully');
        fetchAddresses();
      } catch (error) {
        toast.error('Failed to delete address');
      }
    }
  };

  const handleSetDefault = async (id) => {
    try {
      await addressService.setDefault(id);
      toast.success('Default address updated');
      fetchAddresses();
    } catch (error) {
      toast.error('Failed to set default address');
    }
  };

  if (loading) return <div className="page-container flex justify-center py-20"><LoadingSpinner /></div>;

  return (
    <div className="page-container py-8 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="section-heading mb-0">My Addresses</h1>
        <button onClick={openAddModal} className="btn-primary flex items-center gap-2">
          <HiPlus className="w-5 h-5" />
          Add New Address
        </button>
      </div>

      {addresses.length === 0 ? (
        <EmptyState 
          icon={<HiOutlineMapPin />}
          title="No addresses found"
          message="You haven't saved any addresses yet."
          action={{ label: "Add Address", onClick: openAddModal }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {addresses.map((address, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: index * 0.1 }}
              key={address._id} 
              className={`glass-card p-6 rounded-2xl border-2 transition-all ${address.isDefault ? 'border-primary-500' : 'border-transparent'}`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-on-surface">{address.name}</h3>
                  {address.isDefault && <span className="badge badge-primary text-xs">Default</span>}
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => openEditModal(address)} className="p-2 text-gray-400 hover:text-primary-400 bg-white rounded-full transition-colors">
                    <HiPencil className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(address._id)} className="p-2 text-gray-400 hover:text-red-400 bg-white rounded-full transition-colors">
                    <HiTrash className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="space-y-2 text-sm text-gray-300 mb-6">
                <p className="flex items-center gap-2"><HiOutlinePhone className="text-gray-500" /> {address.phone}</p>
                <div className="flex items-start gap-2">
                  <HiOutlineMapPin className="text-gray-500 mt-0.5 shrink-0" />
                  <p>
                    {address.addressLine1}
                    {address.addressLine2 && <><br />{address.addressLine2}</>}
                    <br />
                    {address.city}, {address.state} {address.zipCode}
                    <br />
                    {address.country}
                  </p>
                </div>
              </div>
              
              {!address.isDefault && (
                <button onClick={() => handleSetDefault(address._id)} className="text-sm font-medium text-primary-400 hover:text-primary-300 flex items-center gap-1">
                  <HiStar className="w-4 h-4" /> Set as Default
                </button>
              )}
            </motion.div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingId ? "Edit Address" : "Add New Address"}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
                <input type="text" {...register('name', { required: 'Name is required' })} className={`input-field w-full ${errors.name ? 'border-red-500' : ''}`} />
                {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Phone Number</label>
                <input type="tel" {...register('phone', { required: 'Phone is required' })} className={`input-field w-full ${errors.phone ? 'border-red-500' : ''}`} />
                {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-400 mb-1">Address Line 1</label>
                <input type="text" {...register('addressLine1', { required: 'Address is required' })} className={`input-field w-full ${errors.addressLine1 ? 'border-red-500' : ''}`} />
                {errors.addressLine1 && <p className="mt-1 text-xs text-red-500">{errors.addressLine1.message}</p>}
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-400 mb-1">Address Line 2 (Optional)</label>
                <input type="text" {...register('addressLine2')} className="input-field w-full" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">City</label>
                <input type="text" {...register('city', { required: 'City is required' })} className={`input-field w-full ${errors.city ? 'border-red-500' : ''}`} />
                {errors.city && <p className="mt-1 text-xs text-red-500">{errors.city.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">State</label>
                <input type="text" {...register('state', { required: 'State is required' })} className={`input-field w-full ${errors.state ? 'border-red-500' : ''}`} />
                {errors.state && <p className="mt-1 text-xs text-red-500">{errors.state.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">ZIP / Postal Code</label>
                <input type="text" {...register('zipCode', { required: 'ZIP code is required' })} className={`input-field w-full ${errors.zipCode ? 'border-red-500' : ''}`} />
                {errors.zipCode && <p className="mt-1 text-xs text-red-500">{errors.zipCode.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Country</label>
                <input type="text" {...register('country', { required: 'Country is required' })} className={`input-field w-full ${errors.country ? 'border-red-500' : ''}`} />
                {errors.country && <p className="mt-1 text-xs text-red-500">{errors.country.message}</p>}
              </div>
            </div>
            
            <div className="flex justify-end gap-3 mt-6">
              <button type="button" onClick={() => setIsModalOpen(false)} className="btn-ghost">Cancel</button>
              <button type="submit" disabled={isSubmitting} className="btn-primary">
                {isSubmitting ? 'Saving...' : 'Save Address'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default AddressBookPage;
