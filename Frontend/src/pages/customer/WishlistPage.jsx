import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineHeart, HiOutlineShoppingCart, HiOutlineTrash } from 'react-icons/hi2';
import toast from 'react-hot-toast';
import useAuthStore from '../../store/authStore';
import useCartStore from '../../store/cartStore';
import wishlistService from '../../services/wishlistService';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import PageBanner from '../../components/common/PageBanner';

import wishlistIllustration from '../../assets/illustrations/wishlist_illustration.jpg';

const WishlistPage = () => {
  const { isAuthenticated } = useAuthStore();
  const { addItem } = useCartStore();
  const navigate = useNavigate();
  
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }
    fetchWishlist();
  }, [isAuthenticated]);

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      const { data } = await wishlistService.get();
      setWishlistItems(data.data || data || []);
    } catch (error) {
      toast.error('Failed to load wishlist');
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (itemId) => {
    try {
      await wishlistService.remove(itemId);
      setWishlistItems(prev => prev.filter(item => item._id !== itemId && item.product?._id !== itemId));
      toast.success('Removed from wishlist');
    } catch (error) {
      toast.error('Failed to remove item');
    }
  };

  const handleMoveToCart = async (item) => {
    try {
      const product = item.product || item;
      addItem({
        productId: product._id,
        name: product.name,
        price: product.price,
        image: product.images?.[0]?.url || product.images?.[0] || '',
        qty: 1
      });
      await handleRemove(item._id || product._id);
      toast.success('Moved to cart');
    } catch (error) {
      toast.error('Failed to move to cart');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="page-container min-h-screen pt-24 pb-12 flex flex-col items-center justify-center bg-background">
        <HiOutlineHeart className="w-20 h-20 text-on-surface-variant mb-6" />
        <h2 className="text-2xl font-bold text-on-surface mb-4">Please log in to view your wishlist</h2>
        <button onClick={() => navigate('/login')} className="btn-primary px-8 py-3 rounded-xl">
          Log In
        </button>
      </div>
    );
  }

  if (loading) return <div className="page-container min-h-screen pt-24 flex justify-center"><LoadingSpinner /></div>;

  return (
    <div className="page-container min-h-screen pt-24 pb-12 bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <PageBanner 
          title="My Wishlist"
          description="Save your favorite items for later"
          illustration={wishlistIllustration}
          backgroundColor="bg-error-container"
          textColor="text-black"
        />

        {wishlistItems.length === 0 ? (
          <EmptyState 
            icon={<HiOutlineHeart className="w-16 h-16" />}
            title="Your wishlist is empty"
            description="Explore our collection and add some items you love!"
            actionText="Start Shopping"
            onAction={() => navigate('/shop')}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlistItems.map((item) => {
              const product = item.product || item;
              const imageUrl = product.images?.[0] 
                ? (product.images[0].startsWith('http') ? product.images[0] : `http://localhost:3001${product.images[0]}`)
                : 'https://via.placeholder.com/400x400?text=No+Image';

              return (
                <motion.div 
                  key={item._id || product._id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="glass-card rounded-2xl overflow-hidden border border-2 border-black group"
                >
                  <div className="relative aspect-square overflow-hidden bg-white">
                    <img 
                      src={imageUrl} 
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <button
                      onClick={() => handleRemove(item._id || product._id)}
                      className="absolute top-4 right-4 p-2 rounded-full bg-white/50 text-on-surface-variant hover:bg-danger-500 hover:text-on-surface backdrop-blur-sm transition-all"
                      title="Remove from wishlist"
                    >
                      <HiOutlineTrash className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="p-5">
                    <Link to={`/product/${product._id}`}>
                      <h3 className="text-lg font-semibold text-on-surface mb-1 hover:text-primary-400 transition-colors truncate">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-xl font-bold text-primary-400 mb-4">₹{product.price?.toLocaleString('en-IN')}</p>
                    <button 
                      onClick={() => handleMoveToCart(item)}
                      className="w-full btn-primary flex items-center justify-center gap-2 py-2.5 rounded-xl transition-transform hover:scale-105 active:scale-95"
                    >
                      <HiOutlineShoppingCart className="w-5 h-5" />
                      <span>Move to Cart</span>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default WishlistPage;
