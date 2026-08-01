import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMagnifyingGlass, HiShieldCheck, HiUser, HiShieldExclamation } from 'react-icons/hi2';
import adminService from '../../services/adminService';

const UserRoleManagementPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [confirmModal, setConfirmModal] = useState({ isOpen: false, userId: null, newRole: '', userName: '' });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const { data } = await adminService.getUsers(); // API Should support this
      // Fallback for mocked if backend not ready
      setUsers(data?.users || data || generateMockUsers()); 
    } catch (error) {
      toast.error('Failed to fetch users, showing offline data');
      setUsers(generateMockUsers());
    } finally {
      setLoading(false);
    }
  };

  const generateMockUsers = () => [
    { _id: '1', name: 'Admin User', email: 'admin@example.com', role: 'admin', isActive: true },
    { _id: '2', name: 'John Doe', email: 'john@example.com', role: 'user', isActive: true },
    { _id: '3', name: 'Jane Smith', email: 'jane@example.com', role: 'moderator', isActive: true },
    { _id: '4', name: 'Blocked User', email: 'blocked@example.com', role: 'user', isActive: false },
  ];

  const handleRoleChange = (user, newRole) => {
    if (user.role === newRole) return;
    setConfirmModal({ isOpen: true, userId: user._id, newRole, userName: user.name });
  };

  const confirmRoleUpdate = async () => {
    try {
      await adminService.updateUserRole(confirmModal.userId, confirmModal.newRole);
      toast.success('Role updated successfully');
      setUsers(users.map(u => u._id === confirmModal.userId ? { ...u, role: confirmModal.newRole } : u));
    } catch (error) {
      toast.error('Failed to update role');
    } finally {
      setConfirmModal({ isOpen: false, userId: null, newRole: '', userName: '' });
    }
  };

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(search.toLowerCase()) || 
    user.email.toLowerCase().includes(search.toLowerCase())
  );

  const getRoleIcon = (role) => {
    switch(role) {
      case 'admin': return <HiShieldCheck className="w-4 h-4" />;
      case 'moderator': return <HiShieldExclamation className="w-4 h-4" />;
      default: return <HiUser className="w-4 h-4" />;
    }
  };

  const getRoleBadgeClass = (role) => {
    switch(role) {
      case 'admin': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'moderator': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default: return 'bg-surface-container text-on-surface-variant border-dark-600';
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="page-container">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="section-heading text-3xl font-bold gradient-text">User Roles</h1>
          <p className="text-on-surface-variant mt-2">Manage user permissions and access</p>
        </div>
        
        <div className="relative w-full md:w-64">
          <HiMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search users..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field w-full pl-10"
          />
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        {loading ? (
          <div className="p-12 flex justify-center"><div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="admin-table w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/50 border-b border-2 border-black">
                  <th className="p-4 font-semibold text-on-surface-variant">User Details</th>
                  <th className="p-4 font-semibold text-on-surface-variant">Current Role</th>
                  <th className="p-4 font-semibold text-on-surface-variant">Status</th>
                  <th className="p-4 font-semibold text-on-surface-variant">Assign Role</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length === 0 ? (
                  <tr><td colSpan="4" className="p-8 text-center text-on-surface-variant">No users found.</td></tr>
                ) : filteredUsers.map((user) => (
                  <tr key={user._id} className="border-b border-2 border-black hover:bg-white/30 transition-colors">
                    <td className="p-4">
                      <div className="font-medium text-on-surface">{user.name}</div>
                      <div className="text-sm text-on-surface-variant">{user.email}</div>
                    </td>
                    <td className="p-4">
                      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getRoleBadgeClass(user.role)} capitalize`}>
                        {getRoleIcon(user.role)} {user.role}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`badge ${user.isActive ? 'badge-success' : 'badge-danger'}`}>
                        {user.isActive ? 'Active' : 'Blocked'}
                      </span>
                    </td>
                    <td className="p-4">
                      <select 
                        className="input-field py-1.5 text-sm bg-surface w-36"
                        value={user.role}
                        onChange={(e) => handleRoleChange(user, e.target.value)}
                      >
                        <option value="user">User</option>
                        <option value="moderator">Moderator</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AnimatePresence>
        {confirmModal.isOpen && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="glass-card w-full max-w-sm p-6">
              <h2 className="text-xl font-bold mb-4">Confirm Role Change</h2>
              <p className="text-on-surface-variant mb-6">
                Are you sure you want to change <span className="font-semibold text-on-surface">{confirmModal.userName}</span>'s role to <span className="font-semibold text-primary-400 capitalize">{confirmModal.newRole}</span>?
              </p>
              <div className="flex gap-3 justify-end">
                <button onClick={() => setConfirmModal({ isOpen: false, userId: null, newRole: '', userName: '' })} className="btn-ghost">Cancel</button>
                <button onClick={confirmRoleUpdate} className="btn-primary">Confirm</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default UserRoleManagementPage;
