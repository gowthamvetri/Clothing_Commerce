import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { HiCheck, HiXMark, HiTrash, HiEye } from 'react-icons/hi2';
import { format } from 'date-fns';
import reviewService from '../../services/reviewService';

const StarRating = ({ rating }) => {
  return (
    <div className="flex text-yellow-400">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className={`w-4 h-4 ${i < rating ? 'fill-current' : 'text-dark-700 fill-current'}`} viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
};

const ReviewManagementPage = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [selectedReview, setSelectedReview] = useState(null);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const { data } = await reviewService.getAllAdmin();
      setReviews(data || []);
    } catch (error) {
      toast.error('Failed to fetch reviews');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await reviewService.updateStatus(id, status);
      toast.success(`Review ${status.toLowerCase()} successfully`);
      fetchReviews();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;
    try {
      await reviewService.delete(id);
      toast.success('Review deleted');
      fetchReviews();
    } catch (error) {
      toast.error('Failed to delete review');
    }
  };

  const filteredReviews = reviews.filter(r => filter === 'All' || r.status === filter.toLowerCase());

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'approved': return 'badge-success';
      case 'rejected': return 'badge-danger';
      default: return 'badge-warning';
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="page-container">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="section-heading text-3xl font-bold gradient-text">Review Management</h1>
          <p className="text-on-surface-variant mt-2">Moderate customer reviews and ratings</p>
        </div>
        
        <div className="flex bg-white p-1 rounded-lg">
          {['All', 'Pending', 'Approved', 'Rejected'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                filter === f ? 'bg-primary-600 text-on-surface' : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
              }`}
            >
              {f}
            </button>
          ))}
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
                  <th className="p-4 font-semibold text-on-surface-variant">Product & User</th>
                  <th className="p-4 font-semibold text-on-surface-variant">Rating</th>
                  <th className="p-4 font-semibold text-on-surface-variant">Review</th>
                  <th className="p-4 font-semibold text-on-surface-variant">Status</th>
                  <th className="p-4 font-semibold text-on-surface-variant">Date</th>
                  <th className="p-4 font-semibold text-on-surface-variant text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredReviews.length === 0 ? (
                  <tr><td colSpan="6" className="p-8 text-center text-on-surface-variant">No reviews found for this filter.</td></tr>
                ) : filteredReviews.map((review) => (
                  <tr key={review._id} className="border-b border-2 border-black hover:bg-white/30 transition-colors">
                    <td className="p-4">
                      <div className="text-sm font-medium text-on-surface">{review.product?.name || 'Unknown Product'}</div>
                      <div className="text-xs text-on-surface-variant">{review.user?.name || 'Anonymous User'}</div>
                    </td>
                    <td className="p-4"><StarRating rating={review.rating} /></td>
                    <td className="p-4 max-w-xs">
                      <div className="font-medium text-sm text-on-surface line-clamp-1">{review.title}</div>
                      <div className="text-xs text-on-surface-variant line-clamp-1">{review.comment}</div>
                    </td>
                    <td className="p-4">
                      <span className={`badge ${getStatusBadgeClass(review.status)} capitalize`}>{review.status}</span>
                    </td>
                    <td className="p-4 text-sm text-on-surface-variant">
                      {(review.createdAt && !isNaN(new Date(review.createdAt).getTime())) ? format(new Date(review.createdAt), 'MMM dd, yyyy') : '-'}
                    </td>
                    <td className="p-4 flex justify-end gap-2">
                      <button onClick={() => setSelectedReview(review)} className="p-2 text-on-surface-variant hover:text-on-surface bg-white rounded transition-colors" title="View Details">
                        <HiEye className="w-4 h-4" />
                      </button>
                      {review.status !== 'approved' && (
                        <button onClick={() => updateStatus(review._id, 'approved')} className="p-2 text-green-400 hover:bg-green-400/10 bg-white rounded transition-colors" title="Approve">
                          <HiCheck className="w-4 h-4" />
                        </button>
                      )}
                      {review.status !== 'rejected' && (
                        <button onClick={() => updateStatus(review._id, 'rejected')} className="p-2 text-red-400 hover:bg-red-400/10 bg-white rounded transition-colors" title="Reject">
                          <HiXMark className="w-4 h-4" />
                        </button>
                      )}
                      <button onClick={() => handleDelete(review._id)} className="p-2 text-on-surface-variant hover:text-red-500 bg-white rounded transition-colors" title="Delete">
                        <HiTrash className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedReview && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="glass-card w-full max-w-lg p-6 relative">
              <button onClick={() => setSelectedReview(null)} className="absolute top-4 right-4 text-on-surface-variant hover:text-on-surface">
                <HiXMark className="w-6 h-6" />
              </button>
              <h2 className="text-xl font-bold mb-4">Review Details</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-on-surface-variant">Product</p>
                    <p className="font-medium">{selectedReview.product?.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-on-surface-variant">User</p>
                    <p className="font-medium">{selectedReview.user?.name}</p>
                  </div>
                </div>
                <div className="border-t border-2 border-black pt-4">
                  <div className="flex items-center gap-3 mb-2">
                    <StarRating rating={selectedReview.rating} />
                    <span className="text-sm text-on-surface-variant">
                      {(selectedReview.createdAt && !isNaN(new Date(selectedReview.createdAt).getTime())) ? format(new Date(selectedReview.createdAt), 'PPp') : ''}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg">{selectedReview.title}</h3>
                  <p className="text-on-surface-variant mt-2 whitespace-pre-wrap">{selectedReview.comment}</p>
                </div>
                <div className="border-t border-2 border-black pt-4 flex gap-3">
                  {selectedReview.status !== 'approved' && (
                    <button onClick={() => { updateStatus(selectedReview._id, 'approved'); setSelectedReview(null); }} className="flex-1 btn-primary bg-green-600 hover:bg-green-500 border-green-500 text-on-surface">Approve</button>
                  )}
                  {selectedReview.status !== 'rejected' && (
                    <button onClick={() => { updateStatus(selectedReview._id, 'rejected'); setSelectedReview(null); }} className="flex-1 btn-danger">Reject</button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ReviewManagementPage;
