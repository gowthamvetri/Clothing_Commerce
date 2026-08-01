import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { HiOutlineStar, HiStar, HiCheckCircle } from 'react-icons/hi2';
import { format } from 'date-fns';
import reviewService from '../../services/reviewService';
import productService from '../../services/productService';
import useAuthStore from '../../store/authStore';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import StarRating from '../../components/common/StarRating';

const ReviewsPage = () => {
  const { user } = useAuthStore();
  const [reviews, setReviews] = useState([]);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm({
    defaultValues: {
      rating: 5,
      productId: '',
      title: '',
      comment: ''
    }
  });

  const rating = watch('rating');

  useEffect(() => {
    fetchData();
  }, [user]);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [reviewsRes, productsRes] = await Promise.all([
        reviewService.getAll(),
        productService.getAll()
      ]);
      
      // Filter reviews for current user if user info is available
      const userReviews = user ? reviewsRes.data.filter(r => r.user?._id === user._id || r.user === user._id) : reviewsRes.data;
      setReviews(userReviews);
      
      // Assuming we only want to show products the user has ordered? For now, we'll just show all products.
      setProducts(productsRes.data?.products || productsRes.data || []);
    } catch (error) {
      toast.error('Failed to load reviews');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true);
      await reviewService.create(data);
      toast.success('Review submitted successfully! It will be visible after approval.');
      reset();
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit review');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <LoadingSpinner />;

  return (
    <div className="page-container py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto"
      >
        <h1 className="text-3xl font-bold text-on-surface mb-8 section-heading">My Reviews</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Write a Review Form */}
          <div className="lg:col-span-1">
            <div className="glass-card p-6 rounded-2xl">
              <h2 className="text-xl font-semibold text-on-surface mb-6">Write a Review</h2>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-2">Product</label>
                  <select
                    {...register('productId', { required: 'Please select a product' })}
                    className="input-field w-full"
                  >
                    <option value="">Select a product to review</option>
                    {products.map(product => (
                      <option key={product._id} value={product._id}>
                        {product.name}
                      </option>
                    ))}
                  </select>
                  {errors.productId && <p className="text-primary-500 text-xs mt-1">{errors.productId.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-2">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setValue('rating', star)}
                        className="text-2xl focus:outline-none"
                      >
                        {star <= rating ? (
                          <HiStar className="text-yellow-400" />
                        ) : (
                          <HiOutlineStar className="text-on-surface-variant" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-2">Title</label>
                  <input
                    type="text"
                    {...register('title', { required: 'Title is required' })}
                    className="input-field w-full"
                    placeholder="Brief summary of your review"
                  />
                  {errors.title && <p className="text-primary-500 text-xs mt-1">{errors.title.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-2">Comment</label>
                  <textarea
                    {...register('comment', { required: 'Comment is required', minLength: { value: 10, message: 'Comment must be at least 10 characters' } })}
                    className="input-field w-full min-h-[120px]"
                    placeholder="What did you like or dislike?"
                  ></textarea>
                  {errors.comment && <p className="text-primary-500 text-xs mt-1">{errors.comment.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full py-3"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            </div>
          </div>

          {/* User's Reviews List */}
          <div className="lg:col-span-2">
            {reviews.length === 0 ? (
              <EmptyState 
                title="No reviews yet" 
                message="You haven't submitted any reviews. Share your thoughts on products you've purchased!" 
                icon={<HiOutlineStar className="w-12 h-12" />}
              />
            ) : (
              <div className="space-y-4">
                {reviews.map((review, index) => (
                  <motion.div
                    key={review._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass-card p-6 rounded-2xl flex flex-col md:flex-row gap-6"
                  >
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold text-lg text-on-surface">{review.product?.name || 'Unknown Product'}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <StarRating rating={review.rating} />
                            <span className="text-on-surface-variant text-sm">{format(new Date(review.createdAt), 'MMM dd, yyyy')}</span>
                          </div>
                        </div>
                        <span className={`badge ${review.status === 'approved' ? 'badge-success' : review.status === 'rejected' ? 'badge-danger' : 'badge-warning'}`}>
                          {review.status || 'pending'}
                        </span>
                      </div>
                      
                      <h4 className="font-medium text-on-surface mt-4">{review.title}</h4>
                      <p className="text-on-surface-variant mt-2 text-sm">{review.comment}</p>
                      
                      {review.status === 'approved' && (
                        <div className="flex items-center gap-1 text-green-400 text-xs mt-4">
                          <HiCheckCircle /> Verified Purchase
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ReviewsPage;
