import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineMagnifyingGlass, HiXMark } from 'react-icons/hi2';
import productService from '../../services/productService';
import categoryService from '../../services/categoryService';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const ProductManagementPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  
  const { register, handleSubmit, reset, formState: { errors }, setValue } = useForm();

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await productService.getAll({ page, limit: 10, search: searchTerm });
      setProducts(response.data.products || []);
      setTotalPages(response.data.totalPages || 1);
    } catch (error) {
      toast.error('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await categoryService.getAll();
      setCategories(response.data || []);
    } catch (error) {
      console.error('Failed to fetch categories');
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [page, searchTerm]);

  useEffect(() => {
    fetchCategories();
  }, []);

  const openAddModal = () => {
    setEditingProduct(null);
    reset({
      name: '', sku: '', description: '', category: '',
      basePrice: '', salePrice: '', stock: '', images: '', colors: '', sizes: ''
    });
    setIsModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    reset({
      name: product.name,
      sku: product.sku,
      description: product.description,
      category: product.category?._id || product.category,
      basePrice: product.basePrice,
      salePrice: product.salePrice || '',
      stock: product.stock,
      images: product.images?.join(', ') || '',
      colors: product.colors?.join(', ') || '',
      sizes: product.sizes?.join(', ') || ''
    });
    setIsModalOpen(true);
  };

  const onSubmit = async (data) => {
    const formattedData = {
      ...data,
      images: data.images.split(',').map(s => s.trim()).filter(Boolean),
      colors: data.colors.split(',').map(s => s.trim()).filter(Boolean),
      sizes: data.sizes.split(',').map(s => s.trim()).filter(Boolean),
      basePrice: Number(data.basePrice),
      salePrice: data.salePrice ? Number(data.salePrice) : undefined,
      stock: Number(data.stock)
    };

    try {
      if (editingProduct) {
        await productService.update(editingProduct._id, formattedData);
        toast.success('Product updated successfully');
      } else {
        await productService.create(formattedData);
        toast.success('Product created successfully');
      }
      setIsModalOpen(false);
      fetchProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save product');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productService.delete(id);
        toast.success('Product deleted');
        fetchProducts();
      } catch (error) {
        toast.error('Failed to delete product');
      }
    }
  };

  return (
    <div className="page-container p-6 bg-background min-h-screen text-on-surface">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Product Management</h1>
        <button onClick={openAddModal} className="btn-primary bg-primary-600 hover:bg-primary-500 px-4 py-2 rounded-lg flex items-center space-x-2">
          <HiOutlinePlus className="w-5 h-5" />
          <span>Add Product</span>
        </button>
      </div>

      <div className="glass-card border border-2 border-black rounded-xl overflow-hidden p-6 mb-6">
        <div className="relative mb-6 w-full max-w-md">
          <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 transform -translate-y-1/2 text-on-surface-variant w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search products by name..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-surface border border-2 border-black rounded-lg pl-10 pr-4 py-2 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none"
          />
        </div>

        {loading ? (
          <div className="flex justify-center p-8"><LoadingSpinner /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="admin-table w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-2 border-black text-on-surface-variant">
                  <th className="py-3 px-4 font-medium">Image</th>
                  <th className="py-3 px-4 font-medium">Name</th>
                  <th className="py-3 px-4 font-medium">SKU</th>
                  <th className="py-3 px-4 font-medium">Category</th>
                  <th className="py-3 px-4 font-medium">Price</th>
                  <th className="py-3 px-4 font-medium">Stock</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.length === 0 ? (
                  <tr><td colSpan="8" className="py-8 text-center text-on-surface-variant">No products found.</td></tr>
                ) : (
                  products.map(product => (
                    <tr key={product._id} className="border-b border-2 border-black hover:bg-white/50">
                      <td className="py-3 px-4">
                        <img 
                          src={product.images?.[0] ? (product.images[0].startsWith('http') ? product.images[0] : `http://localhost:3001${product.images[0]}`) : 'https://via.placeholder.com/40x40?text=No+Image'} 
                          alt={product.name} 
                          className="w-12 h-12 rounded object-cover"
                        />
                      </td>
                      <td className="py-3 px-4 font-medium max-w-[200px] truncate">{product.name}</td>
                      <td className="py-3 px-4 text-on-surface-variant">{product.sku}</td>
                      <td className="py-3 px-4 text-on-surface-variant">{product.category?.name || 'N/A'}</td>
                      <td className="py-3 px-4">₹{product.salePrice || product.basePrice}</td>
                      <td className="py-3 px-4">
                        <span className={product.stock < 10 ? 'text-danger-500 font-bold' : 'text-success-500'}>{product.stock}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs ${product.isActive ? 'bg-success-500/10 text-success-500' : 'bg-danger-500/10 text-danger-500'}`}>
                          {product.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button onClick={() => openEditModal(product)} className="text-blue-400 hover:text-blue-300 p-2">
                          <HiOutlinePencil className="w-5 h-5" />
                        </button>
                        <button onClick={() => handleDelete(product._id)} className="text-danger-400 hover:text-danger-300 p-2">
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

        {totalPages > 1 && (
          <div className="flex justify-center mt-6 space-x-2">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button 
                key={idx} 
                onClick={() => setPage(idx + 1)}
                className={`w-8 h-8 rounded-full ${page === idx + 1 ? 'bg-primary-600 text-on-surface' : 'bg-white text-on-surface-variant hover:bg-surface-container'}`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-surface border border-2 border-black rounded-xl w-full max-w-2xl my-8 relative">
            <div className="flex justify-between items-center p-6 border-b border-2 border-black">
              <h2 className="text-xl font-bold">{editingProduct ? 'Edit Product' : 'Add Product'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-on-surface-variant hover:text-on-surface"><HiXMark className="w-6 h-6" /></button>
            </div>
            
            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-on-surface-variant mb-1">Name *</label>
                  <input {...register('name', { required: true })} className="w-full bg-background border border-2 border-black rounded-lg px-3 py-2 outline-none focus:border-primary-500" />
                </div>
                <div>
                  <label className="block text-sm text-on-surface-variant mb-1">SKU *</label>
                  <input {...register('sku', { required: true })} className="w-full bg-background border border-2 border-black rounded-lg px-3 py-2 outline-none focus:border-primary-500" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm text-on-surface-variant mb-1">Description *</label>
                  <textarea {...register('description', { required: true })} rows={3} className="w-full bg-background border border-2 border-black rounded-lg px-3 py-2 outline-none focus:border-primary-500" />
                </div>
                <div>
                  <label className="block text-sm text-on-surface-variant mb-1">Category *</label>
                  <select {...register('category', { required: true })} className="w-full bg-background border border-2 border-black rounded-lg px-3 py-2 outline-none focus:border-primary-500 text-on-surface">
                    <option value="">Select Category</option>
                    {categories.map(c => (
                      <option key={c._id} value={c._id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-on-surface-variant mb-1">Base Price (₹) *</label>
                  <input type="number" {...register('basePrice', { required: true, min: 0 })} className="w-full bg-background border border-2 border-black rounded-lg px-3 py-2 outline-none focus:border-primary-500" />
                </div>
                <div>
                  <label className="block text-sm text-on-surface-variant mb-1">Sale Price (₹)</label>
                  <input type="number" {...register('salePrice')} className="w-full bg-background border border-2 border-black rounded-lg px-3 py-2 outline-none focus:border-primary-500" />
                </div>
                <div>
                  <label className="block text-sm text-on-surface-variant mb-1">Stock *</label>
                  <input type="number" {...register('stock', { required: true, min: 0 })} className="w-full bg-background border border-2 border-black rounded-lg px-3 py-2 outline-none focus:border-primary-500" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm text-on-surface-variant mb-1">Images (comma separated URLs) *</label>
                  <input {...register('images', { required: true })} className="w-full bg-background border border-2 border-black rounded-lg px-3 py-2 outline-none focus:border-primary-500" />
                </div>
                <div>
                  <label className="block text-sm text-on-surface-variant mb-1">Colors (comma separated)</label>
                  <input {...register('colors')} className="w-full bg-background border border-2 border-black rounded-lg px-3 py-2 outline-none focus:border-primary-500" />
                </div>
                <div>
                  <label className="block text-sm text-on-surface-variant mb-1">Sizes (comma separated)</label>
                  <input {...register('sizes')} className="w-full bg-background border border-2 border-black rounded-lg px-3 py-2 outline-none focus:border-primary-500" />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 pt-4 border-t border-2 border-black mt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-lg border border-2 border-black hover:bg-white">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-primary-600 hover:bg-primary-500 text-on-surface font-medium">
                  {editingProduct ? 'Update Product' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductManagementPage;
