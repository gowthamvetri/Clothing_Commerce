import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { HiOutlineCheck, HiOutlineExclamationTriangle, HiOutlineXCircle, HiOutlineCube } from 'react-icons/hi2';
import adminService from '../../services/adminService';
import productService from '../../services/productService';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const InventoryManagementPage = () => {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  
  const [updatingId, setUpdatingId] = useState(null);
  const [stockInput, setStockInput] = useState({});

  const fetchInventory = async () => {
    setLoading(true);
    try {
      const response = await adminService.getInventory();
      setInventory(response.data || []);
      
      const initialStock = {};
      (response.data || []).forEach(item => {
        initialStock[item._id] = item.stock;
      });
      setStockInput(initialStock);
    } catch (error) {
      toast.error('Failed to fetch inventory');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleStockUpdate = async (id) => {
    const newStock = parseInt(stockInput[id]);
    if (isNaN(newStock) || newStock < 0) {
      toast.error('Please enter a valid stock number');
      return;
    }

    setUpdatingId(id);
    try {
      await productService.update(id, { stock: newStock });
      toast.success('Stock updated successfully');
      setInventory(inventory.map(item => item._id === id ? { ...item, stock: newStock } : item));
    } catch (error) {
      toast.error('Failed to update stock');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleStockChange = (id, value) => {
    setStockInput({ ...stockInput, [id]: value });
  };

  const getStockStatus = (stock) => {
    if (stock === 0) return { label: 'Out of Stock', color: 'text-danger-500', bg: 'bg-danger-500/10' };
    if (stock <= 20) return { label: 'Low Stock', color: 'text-warning-500', bg: 'bg-warning-500/10' };
    return { label: 'In Stock', color: 'text-success-500', bg: 'bg-success-500/10' };
  };

  const filteredInventory = inventory.filter(item => {
    if (filter === 'All') return true;
    if (filter === 'In Stock') return item.stock > 20;
    if (filter === 'Low Stock') return item.stock > 0 && item.stock <= 20;
    if (filter === 'Out of Stock') return item.stock === 0;
    return true;
  });

  const totalProducts = inventory.length;
  const inStockCount = inventory.filter(i => i.stock > 20).length;
  const lowStockCount = inventory.filter(i => i.stock > 0 && i.stock <= 20).length;
  const outOfStockCount = inventory.filter(i => i.stock === 0).length;

  return (
    <div className="page-container p-6 bg-background min-h-screen text-on-surface">
      <h1 className="text-2xl font-bold mb-6">Inventory Management</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="glass-card p-4 rounded-xl border border-2 border-black flex items-center space-x-4">
          <div className="p-3 bg-blue-500/20 text-blue-500 rounded-lg"><HiOutlineCube className="w-6 h-6" /></div>
          <div><p className="text-on-surface-variant text-xs">Total Products</p><p className="text-xl font-bold">{totalProducts}</p></div>
        </div>
        <div className="glass-card p-4 rounded-xl border border-2 border-black flex items-center space-x-4">
          <div className="p-3 bg-success-500/20 text-success-500 rounded-lg"><HiOutlineCheck className="w-6 h-6" /></div>
          <div><p className="text-on-surface-variant text-xs">In Stock</p><p className="text-xl font-bold">{inStockCount}</p></div>
        </div>
        <div className="glass-card p-4 rounded-xl border border-2 border-black flex items-center space-x-4">
          <div className="p-3 bg-warning-500/20 text-warning-500 rounded-lg"><HiOutlineExclamationTriangle className="w-6 h-6" /></div>
          <div><p className="text-on-surface-variant text-xs">Low Stock</p><p className="text-xl font-bold">{lowStockCount}</p></div>
        </div>
        <div className="glass-card p-4 rounded-xl border border-2 border-black flex items-center space-x-4">
          <div className="p-3 bg-danger-500/20 text-danger-500 rounded-lg"><HiOutlineXCircle className="w-6 h-6" /></div>
          <div><p className="text-on-surface-variant text-xs">Out of Stock</p><p className="text-xl font-bold">{outOfStockCount}</p></div>
        </div>
      </div>

      <div className="glass-card border border-2 border-black rounded-xl overflow-hidden p-6">
        <div className="flex flex-wrap gap-2 mb-6">
          {['All', 'In Stock', 'Low Stock', 'Out of Stock'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === f 
                  ? 'bg-primary-600 text-on-surface' 
                  : 'bg-surface border border-2 border-black text-on-surface-variant hover:bg-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center p-8"><LoadingSpinner /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="admin-table w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-2 border-black text-on-surface-variant">
                  <th className="py-3 px-4 font-medium">Product</th>
                  <th className="py-3 px-4 font-medium">SKU</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium text-right">Current Stock</th>
                  <th className="py-3 px-4 font-medium text-right">Update Stock</th>
                </tr>
              </thead>
              <tbody>
                {filteredInventory.length === 0 ? (
                  <tr><td colSpan="5" className="py-8 text-center text-on-surface-variant">No products found.</td></tr>
                ) : (
                  filteredInventory.map(item => {
                    const status = getStockStatus(item.stock);
                    return (
                      <tr key={item._id} className="border-b border-2 border-black hover:bg-white/50">
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-3">
                            <img src={item.images?.[0] ? (item.images[0].startsWith('http') ? item.images[0] : `http://localhost:3001${item.images[0]}`) : 'https://via.placeholder.com/40x40?text=No+Image'} alt={item.name} className="w-10 h-10 rounded object-cover bg-white" />
                            <span className="font-medium max-w-[200px] truncate">{item.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-on-surface-variant">{item.sku}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-bold ${status.bg} ${status.color}`}>
                            {status.label}
                          </span>
                        </td>
                        <td className={`py-3 px-4 text-right font-bold text-lg ${status.color}`}>
                          {item.stock}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end space-x-2">
                            <input 
                              type="number" 
                              min="0"
                              value={stockInput[item._id] !== undefined ? stockInput[item._id] : item.stock}
                              onChange={(e) => handleStockChange(item._id, e.target.value)}
                              className="w-20 bg-surface border border-2 border-black rounded px-2 py-1 outline-none focus:border-primary-500 text-right"
                            />
                            <button 
                              onClick={() => handleStockUpdate(item._id)}
                              disabled={updatingId === item._id || Number(stockInput[item._id]) === item.stock}
                              className={`px-3 py-1 rounded text-xs font-medium ${
                                updatingId === item._id || Number(stockInput[item._id]) === item.stock
                                  ? 'bg-white text-on-surface-variant cursor-not-allowed'
                                  : 'bg-primary-600 hover:bg-primary-500 text-on-surface'
                              }`}
                            >
                              {updatingId === item._id ? 'Saving...' : 'Update'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default InventoryManagementPage;
