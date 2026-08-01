import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiXMark } from 'react-icons/hi2';
import categoryService from '../../services/categoryService';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const CategoryManagementPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  
  const { register, handleSubmit, reset, watch, setValue, formState: { errors } } = useForm();
  const nameValue = watch('name');

  useEffect(() => {
    if (nameValue && !editingCategory) {
      setValue('slug', nameValue.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
    }
  }, [nameValue, editingCategory, setValue]);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const response = await categoryService.getAll();
      setCategories(response.data || []);
    } catch (error) {
      toast.error('Failed to fetch categories');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const openAddModal = () => {
    setEditingCategory(null);
    reset({ name: '', slug: '', description: '', image: '', sortOrder: 0, isActive: true });
    setIsModalOpen(true);
  };

  const openEditModal = (category) => {
    setEditingCategory(category);
    reset({
      name: category.name,
      slug: category.slug,
      description: category.description || '',
      image: category.image || '',
      sortOrder: category.sortOrder || 0,
      isActive: category.isActive !== false
    });
    setIsModalOpen(true);
  };

  const onSubmit = async (data) => {
    try {
      if (editingCategory) {
        await categoryService.update(editingCategory._id, data);
        toast.success('Category updated successfully');
      } else {
        await categoryService.create(data);
        toast.success('Category created successfully');
      }
      setIsModalOpen(false);
      fetchCategories();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save category');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await categoryService.delete(id);
        toast.success('Category deleted');
        fetchCategories();
      } catch (error) {
        toast.error('Failed to delete category');
      }
    }
  };

  return (
    <div className="page-container p-6 bg-background min-h-screen text-on-surface">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Category Management</h1>
        <button onClick={openAddModal} className="btn-primary bg-primary-600 hover:bg-primary-500 px-4 py-2 rounded-lg flex items-center space-x-2">
          <HiOutlinePlus className="w-5 h-5" />
          <span>Add Category</span>
        </button>
      </div>

      <div className="glass-card border border-2 border-black rounded-xl overflow-hidden p-6">
        {loading ? (
          <div className="flex justify-center p-8"><LoadingSpinner /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="admin-table w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-2 border-black text-on-surface-variant">
                  <th className="py-3 px-4 font-medium">Image</th>
                  <th className="py-3 px-4 font-medium">Name</th>
                  <th className="py-3 px-4 font-medium">Slug</th>
                  <th className="py-3 px-4 font-medium">Description</th>
                  <th className="py-3 px-4 font-medium">Sort Order</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.length === 0 ? (
                  <tr><td colSpan="7" className="py-8 text-center text-on-surface-variant">No categories found.</td></tr>
                ) : (
                  categories.map(category => (
                    <tr key={category._id} className="border-b border-2 border-black hover:bg-white/50">
                      <td className="py-3 px-4">
                        <img 
                          src={category.image ? (category.image.startsWith('http') ? category.image : `http://localhost:3001${category.image}`) : 'https://via.placeholder.com/40x40?text=No+Image'} 
                          alt={category.name} 
                          className="w-12 h-12 rounded object-cover bg-white"
                        />
                      </td>
                      <td className="py-3 px-4 font-medium">{category.name}</td>
                      <td className="py-3 px-4 text-on-surface-variant">{category.slug}</td>
                      <td className="py-3 px-4 text-on-surface-variant max-w-[200px] truncate">{category.description || '-'}</td>
                      <td className="py-3 px-4 text-on-surface-variant">{category.sortOrder || 0}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs ${category.isActive !== false ? 'bg-success-500/10 text-success-500' : 'bg-danger-500/10 text-danger-500'}`}>
                          {category.isActive !== false ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button onClick={() => openEditModal(category)} className="text-blue-400 hover:text-blue-300 p-2">
                          <HiOutlinePencil className="w-5 h-5" />
                        </button>
                        <button onClick={() => handleDelete(category._id)} className="text-danger-400 hover:text-danger-300 p-2">
                          <HiOutlineTrash className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-surface border border-2 border-black rounded-xl w-full max-w-lg my-8 relative">
            <div className="flex justify-between items-center p-6 border-b border-2 border-black">
              <h2 className="text-xl font-bold">{editingCategory ? 'Edit Category' : 'Add Category'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-on-surface-variant hover:text-on-surface"><HiXMark className="w-6 h-6" /></button>
            </div>
            
            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
              <div>
                <label className="block text-sm text-on-surface-variant mb-1">Name *</label>
                <input {...register('name', { required: true })} className="w-full bg-background border border-2 border-black rounded-lg px-3 py-2 outline-none focus:border-primary-500" />
              </div>
              <div>
                <label className="block text-sm text-on-surface-variant mb-1">Slug *</label>
                <input {...register('slug', { required: true })} className="w-full bg-background border border-2 border-black rounded-lg px-3 py-2 outline-none focus:border-primary-500" />
              </div>
              <div>
                <label className="block text-sm text-on-surface-variant mb-1">Description</label>
                <textarea {...register('description')} rows={3} className="w-full bg-background border border-2 border-black rounded-lg px-3 py-2 outline-none focus:border-primary-500" />
              </div>
              <div>
                <label className="block text-sm text-on-surface-variant mb-1">Image URL</label>
                <input {...register('image')} className="w-full bg-background border border-2 border-black rounded-lg px-3 py-2 outline-none focus:border-primary-500" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-on-surface-variant mb-1">Sort Order</label>
                  <input type="number" {...register('sortOrder')} className="w-full bg-background border border-2 border-black rounded-lg px-3 py-2 outline-none focus:border-primary-500" />
                </div>
                <div className="flex items-center pt-6">
                  <input type="checkbox" id="isActive" {...register('isActive')} className="w-4 h-4 text-primary-600 rounded border-2 border-black bg-background focus:ring-primary-500 focus:ring-offset-dark-900" />
                  <label htmlFor="isActive" className="ml-2 text-sm text-on-surface-variant">Active Category</label>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 pt-4 border-t border-2 border-black mt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-lg border border-2 border-black hover:bg-white">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-primary-600 hover:bg-primary-500 text-on-surface font-medium">
                  {editingCategory ? 'Update Category' : 'Create Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryManagementPage;
