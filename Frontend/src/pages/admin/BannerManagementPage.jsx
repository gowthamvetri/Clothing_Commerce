import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';
import { HiPlus, HiPencil, HiTrash, HiXMark, HiPhoto } from 'react-icons/hi2';
import bannerService from '../../services/bannerService';

const BannerManagementPage = () => {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState(null);

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

  useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    try {
      setLoading(true);
      const { data } = await bannerService.getAllAdmin();
      setBanners(data || []);
    } catch (error) {
      toast.error('Failed to fetch banners');
    } finally {
      setLoading(false);
    }
  };

  const openModal = (banner = null) => {
    setEditingBanner(banner);
    if (banner) {
      const bannerImg = banner.image || banner.imageUrl || '';
      setValue('title', banner.title);
      setValue('imageUrl', bannerImg);
      setValue('image', bannerImg);
      setValue('link', banner.link);
      setValue('position', banner.position);
      setValue('sortOrder', banner.sortOrder);
      setValue('isActive', banner.isActive);
    } else {
      reset({ position: 'hero', sortOrder: 0, isActive: true });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingBanner(null);
    reset();
  };

  const onSubmit = async (formData) => {
    try {
      const payload = {
        ...formData,
        image: formData.imageUrl || formData.image,
        imageUrl: formData.imageUrl || formData.image,
      };
      if (editingBanner) {
        await bannerService.update(editingBanner._id, payload);
        toast.success('Banner updated successfully');
      } else {
        await bannerService.create(payload);
        toast.success('Banner created successfully');
      }
      closeModal();
      fetchBanners();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save banner');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this banner?')) return;
    try {
      await bannerService.delete(id);
      toast.success('Banner deleted');
      fetchBanners();
    } catch (error) {
      toast.error('Failed to delete banner');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="page-container"
    >
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="section-heading text-3xl font-bold gradient-text">Banner Management</h1>
          <p className="text-on-surface-variant mt-2">Manage marketing banners across the site</p>
        </div>
        <button className="btn-primary flex items-center gap-2" onClick={() => openModal()}>
          <HiPlus className="w-5 h-5" /> Add Banner
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center p-12">
          <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : banners.length === 0 ? (
        <div className="glass-card p-12 text-center text-on-surface-variant flex flex-col items-center">
          <HiPhoto className="w-16 h-16 mb-4 text-dark-600" />
          <p>No banners found. Create one to get started.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {banners.map((banner) => {
            const imgSrc = banner.image || banner.imageUrl || '';
            const displaySrc = imgSrc ? (imgSrc.startsWith('http') ? imgSrc : `http://localhost:3001${imgSrc}`) : 'https://picsum.photos/400/200';
            return (
              <div key={banner._id} className="glass-card overflow-hidden flex flex-col">
                <div className="relative h-48 bg-white">
                  <img 
                    src={displaySrc} 
                    alt={banner.title} 
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.src = 'https://picsum.photos/400/200'; }}
                  />
                  {!banner.isActive && (
                    <div className="absolute top-2 right-2 badge badge-danger">Inactive</div>
                  )}
                  <div className="absolute top-2 left-2 badge badge-primary capitalize">{banner.position}</div>
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="font-bold text-lg mb-1 line-clamp-1">{banner.title}</h3>
                  <p className="text-sm text-on-surface-variant mb-4 line-clamp-1 truncate">{banner.link || 'No link'}</p>
                  <div className="flex justify-between items-center mt-auto">
                    <span className="text-xs text-on-surface-variant">Order: {banner.sortOrder}</span>
                    <div className="flex gap-2">
                      <button onClick={() => openModal(banner)} className="p-2 bg-white rounded hover:text-primary-400 transition-colors">
                        <HiPencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(banner._id)} className="p-2 bg-white rounded hover:text-red-400 transition-colors">
                        <HiTrash className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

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
            <h2 className="text-xl font-bold mb-6">{editingBanner ? 'Edit Banner' : 'Add Banner'}</h2>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-on-surface-variant mb-1">Title</label>
                <input
                  type="text"
                  {...register('title', { required: 'Title is required' })}
                  className="input-field w-full"
                  placeholder="Summer Sale 2024"
                />
                {errors.title && <span className="text-red-400 text-xs mt-1">{errors.title.message}</span>}
              </div>

              <div>
                <label className="block text-sm font-medium text-on-surface-variant mb-1">Image URL</label>
                <input
                  type="text"
                  {...register('imageUrl', { required: 'Image URL is required' })}
                  className="input-field w-full"
                  placeholder="https://example.com/image.jpg"
                />
                {errors.imageUrl && <span className="text-red-400 text-xs mt-1">{errors.imageUrl.message}</span>}
              </div>

              <div>
                <label className="block text-sm font-medium text-on-surface-variant mb-1">Link (Optional)</label>
                <input
                  type="text"
                  {...register('link')}
                  className="input-field w-full"
                  placeholder="/category/summer"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-1">Position</label>
                  <select {...register('position')} className="input-field w-full bg-surface">
                    <option value="hero">Hero (Top)</option>
                    <option value="sidebar">Sidebar</option>
                    <option value="footer">Footer</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-1">Sort Order</label>
                  <input
                    type="number"
                    {...register('sortOrder')}
                    className="input-field w-full"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 mt-4">
                <input type="checkbox" id="isActive" {...register('isActive')} className="w-4 h-4 rounded bg-white border-dark-600 text-primary-500 focus:ring-primary-500" />
                <label htmlFor="isActive" className="text-sm font-medium text-on-surface-variant">Is Active</label>
              </div>

              <div className="flex justify-end gap-3 mt-8">
                <button type="button" onClick={closeModal} className="btn-ghost">Cancel</button>
                <button type="submit" className="btn-primary">{editingBanner ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};

export default BannerManagementPage;
