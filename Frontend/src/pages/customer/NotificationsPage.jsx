import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineBell, HiOutlineShoppingBag, HiOutlineTag, HiOutlineCheckCircle, HiCheck } from 'react-icons/hi2';
import { formatDistanceToNow } from 'date-fns';
import toast from 'react-hot-toast';
import notificationService from '../../services/notificationService';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      setIsLoading(true);
      const res = await notificationService.getAll();
      setNotifications(res.data || []);
    } catch (error) {
      toast.error('Failed to load notifications');
    } finally {
      setIsLoading(false);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await notificationService.markAllRead();
      setNotifications(notifications.map(n => ({ ...n, isRead: true })));
      toast.success('All notifications marked as read');
    } catch (error) {
      toast.error('Failed to mark all as read');
    }
  };

  const handleMarkRead = async (id, currentStatus) => {
    if (currentStatus) return; // Already read
    
    try {
      await notificationService.markRead(id);
      setNotifications(notifications.map(n => 
        n._id === id ? { ...n, isRead: true } : n
      ));
    } catch (error) {
      toast.error('Failed to mark notification as read');
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'order': return <HiOutlineShoppingBag className="text-blue-400" />;
      case 'promo': return <HiOutlineTag className="text-primary-400" />;
      case 'system': return <HiOutlineCheckCircle className="text-green-400" />;
      default: return <HiOutlineBell className="text-on-surface-variant" />;
    }
  };

  if (isLoading) return <LoadingSpinner />;

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="page-container py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-on-surface section-heading">Notifications</h1>
            <p className="text-on-surface-variant mt-2">You have {unreadCount} unread messages</p>
          </div>
          
          {unreadCount > 0 && (
            <button 
              onClick={handleMarkAllRead}
              className="btn-ghost flex items-center gap-2 text-sm"
            >
              <HiCheck className="w-5 h-5" /> Mark all as read
            </button>
          )}
        </div>

        {notifications.length === 0 ? (
          <EmptyState 
            title="No notifications yet" 
            message="We'll let you know when there's an update on your orders or special promotions."
            icon={<HiOutlineBell className="w-12 h-12" />}
          />
        ) : (
          <div className="space-y-4">
            <AnimatePresence>
              {notifications.map((notification, index) => (
                <motion.div
                  key={notification._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleMarkRead(notification._id, notification.isRead)}
                  className={`glass-card p-4 rounded-xl flex gap-4 cursor-pointer transition-all hover:bg-white/80 ${
                    !notification.isRead ? 'border-l-4 border-l-primary-500 bg-white/50' : 'opacity-70'
                  }`}
                >
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0 border border-2 border-black">
                    {getIcon(notification.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className={`font-semibold truncate pr-4 ${!notification.isRead ? 'text-on-surface' : 'text-on-surface-variant'}`}>
                        {notification.title}
                      </h3>
                      <span className="text-xs text-on-surface-variant whitespace-nowrap mt-1">
                        {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
                      </span>
                    </div>
                    <p className={`text-sm ${!notification.isRead ? 'text-on-surface-variant' : 'text-on-surface-variant'}`}>
                      {notification.message}
                    </p>
                  </div>
                  
                  {!notification.isRead && (
                    <div className="w-2 h-2 rounded-full bg-primary-500 mt-2 shrink-0"></div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default NotificationsPage;
