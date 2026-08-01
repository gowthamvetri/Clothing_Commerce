import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { HiOutlineMagnifyingGlass, HiOutlineEye, HiXMark } from 'react-icons/hi2';
import { format } from 'date-fns';
import adminService from '../../services/adminService';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const CustomerManagementPage = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchCustomers = async () => {
    setLoading(true);
    try {
      const response = await adminService.getUsers({ search: searchTerm });
      setCustomers(response.data.users || []);
    } catch (error) {
      toast.error('Failed to fetch customers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, [searchTerm]);

  const handleStatusToggle = async (id, currentStatus) => {
    try {
      await adminService.updateUserStatus(id, !currentStatus);
      toast.success(`User ${!currentStatus ? 'activated' : 'deactivated'} successfully`);
      fetchCustomers();
    } catch (error) {
      toast.error('Failed to update user status');
    }
  };

  const handleRoleChange = async (id, newRole) => {
    try {
      await adminService.updateUserRole(id, newRole);
      toast.success(`User role updated to ${newRole}`);
      fetchCustomers();
    } catch (error) {
      toast.error('Failed to update user role');
    }
  };

  const viewCustomerDetails = (customer) => {
    setSelectedCustomer(customer);
    setIsModalOpen(true);
  };

  return (
    <div className="page-container p-6 bg-background min-h-screen text-on-surface">
      <h1 className="text-2xl font-bold mb-6">Customer Management</h1>

      <div className="glass-card border border-2 border-black rounded-xl overflow-hidden p-6">
        <div className="relative mb-6 w-full max-w-md">
          <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 transform -translate-y-1/2 text-on-surface-variant w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search by name or email..." 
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
                  <th className="py-3 px-4 font-medium">Avatar</th>
                  <th className="py-3 px-4 font-medium">Name</th>
                  <th className="py-3 px-4 font-medium">Email</th>
                  <th className="py-3 px-4 font-medium">Phone</th>
                  <th className="py-3 px-4 font-medium">Role</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium">Joined</th>
                  <th className="py-3 px-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.length === 0 ? (
                  <tr><td colSpan="8" className="py-8 text-center text-on-surface-variant">No customers found.</td></tr>
                ) : (
                  customers.map(customer => (
                    <tr key={customer._id} className="border-b border-2 border-black hover:bg-white/50">
                      <td className="py-3 px-4">
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary-400 font-bold uppercase overflow-hidden">
                          {customer.avatar ? (
                            <img src={customer.avatar.startsWith('http') ? customer.avatar : `http://localhost:3001${customer.avatar}`} alt={customer.name} className="w-full h-full object-cover" />
                          ) : (
                            customer.name?.charAt(0) || 'U'
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4 font-medium">{customer.name}</td>
                      <td className="py-3 px-4 text-on-surface-variant">{customer.email}</td>
                      <td className="py-3 px-4 text-on-surface-variant">{customer.phone || '-'}</td>
                      <td className="py-3 px-4">
                        <select 
                          value={customer.role}
                          onChange={(e) => handleRoleChange(customer._id, e.target.value)}
                          className={`bg-surface border border-2 border-black rounded px-2 py-1 text-xs outline-none font-medium ${
                            customer.role === 'admin' ? 'text-purple-400 bg-purple-500/10' : 'text-blue-400 bg-blue-500/10'
                          }`}
                        >
                          <option value="user">User</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>
                      <td className="py-3 px-4">
                        <button 
                          onClick={() => handleStatusToggle(customer._id, customer.isActive !== false)}
                          className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                            customer.isActive !== false 
                              ? 'bg-success-500/20 text-success-500 hover:bg-success-500/30' 
                              : 'bg-danger-500/20 text-danger-500 hover:bg-danger-500/30'
                          }`}
                        >
                          {customer.isActive !== false ? 'Active' : 'Inactive'}
                        </button>
                      </td>
                      <td className="py-3 px-4 text-on-surface-variant text-sm">
                        {(customer.createdAt && !isNaN(new Date(customer.createdAt).getTime())) ? format(new Date(customer.createdAt), 'MMM dd, yyyy') : '-'}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button onClick={() => viewCustomerDetails(customer)} className="text-blue-400 hover:text-blue-300 p-2">
                          <HiOutlineEye className="w-5 h-5" />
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

      {isModalOpen && selectedCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-surface border border-2 border-black rounded-xl w-full max-w-lg my-8 relative">
            <div className="flex justify-between items-center p-6 border-b border-2 border-black">
              <h2 className="text-xl font-bold">Customer Details</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-on-surface-variant hover:text-on-surface"><HiXMark className="w-6 h-6" /></button>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center text-primary-400 text-2xl font-bold uppercase overflow-hidden border-2 border-2 border-black">
                  {selectedCustomer.avatar ? (
                    <img src={selectedCustomer.avatar.startsWith('http') ? selectedCustomer.avatar : `http://localhost:3001${selectedCustomer.avatar}`} alt={selectedCustomer.name} className="w-full h-full object-cover" />
                  ) : (
                    selectedCustomer.name?.charAt(0) || 'U'
                  )}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-on-surface">{selectedCustomer.name}</h3>
                  <p className="text-on-surface-variant">{selectedCustomer.email}</p>
                  <span className={`inline-block mt-2 px-2 py-1 rounded text-xs font-bold uppercase ${
                    selectedCustomer.role === 'admin' ? 'bg-purple-500/20 text-purple-400' : 'bg-blue-500/20 text-blue-400'
                  }`}>
                    {selectedCustomer.role}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-background p-4 rounded-lg border border-dark-800">
                  <span className="block text-xs text-on-surface-variant uppercase font-bold mb-1">Phone Number</span>
                  <span className="text-on-surface">{selectedCustomer.phone || 'Not provided'}</span>
                </div>
                <div className="bg-background p-4 rounded-lg border border-dark-800">
                  <span className="block text-xs text-on-surface-variant uppercase font-bold mb-1">Status</span>
                  <span className={selectedCustomer.isActive !== false ? 'text-success-500 font-medium' : 'text-danger-500 font-medium'}>
                    {selectedCustomer.isActive !== false ? 'Active Account' : 'Deactivated Account'}
                  </span>
                </div>
                <div className="bg-background p-4 rounded-lg border border-dark-800">
                  <span className="block text-xs text-on-surface-variant uppercase font-bold mb-1">Member Since</span>
                  <span className="text-on-surface">
                    {(selectedCustomer.createdAt && !isNaN(new Date(selectedCustomer.createdAt).getTime())) ? format(new Date(selectedCustomer.createdAt), 'MMMM dd, yyyy') : 'Unknown'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerManagementPage;
