import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineHeart, HiOutlineShoppingCart, HiOutlineMinus, HiOutlinePlus } from 'react-icons/hi2';
import productService from '../../services/productService';
import reviewService from '../../services/reviewService';
import wishlistService from '../../services/wishlistService';
import useCartStore from '../../store/cartStore';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ProductCard from '../../components/common/ProductCard';
import StarRating from '../../components/common/StarRating';
import Breadcrumb from '../../components/common/Breadcrumb';
import { toast } from 'react-hot-toast';

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Selection state
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  const addItemToCart = useCartStore(state => state.addItem);

  useEffect(() => {
    fetchProductDetails();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  const fetchProductDetails = async () => {
    try {
      setLoading(true);
      const { data: productData } = await productService.getById(id);
      setProduct(productData);
      
      // Auto-select first available options
      if (productData.sizes && productData.sizes.length > 0) setSelectedSize(productData.sizes[0]);
      if (productData.colors && productData.colors.length > 0) setSelectedColor(productData.colors[0]);

      // Fetch related and reviews in parallel
      const [reviewsRes, relatedRes] = await Promise.all([
        reviewService.getAll({ productId: id }).catch(() => ({ data: { reviews: [] } })),
        productService.getAll({ category: productData.category?._id, limit: 4 }).catch(() => ({ data: { products: [] } }))
      ]);

      setReviews(reviewsRes.data?.reviews || []);
      setRelatedProducts(
        (relatedRes.data?.products || []).filter(p => p._id !== id).slice(0, 4)
      );

    } catch (error) {
      console.error('Error fetching product details:', error);
      toast.error('Failed to load product details');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (product.sizes?.length && !selectedSize) {
      return toast.error('Please select a size');
    }
    if (product.colors?.length && !selectedColor) {
      return toast.error('Please select a color');
    }
    
    setIsAdding(true);
    setTimeout(() => {
      addItemToCart({
        productId: product._id,
        name: product.name,
        image: product.images?.[0]?.url || product.images?.[0] || '',
        qty: quantity,
        price: product.salePrice || product.price,
        options: {
          size: selectedSize,
          color: selectedColor
        }
      });
      toast.success('Added to cart');
      setIsAdding(false);
    }, 500);
  };

  const handleAddToWishlist = async () => {
    try {
      await wishlistService.add({ productId: product._id });
      toast.success('Added to wishlist');
    } catch (error) {
      toast.error('Could not add to wishlist or already added');
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-background flex items-center justify-center"><LoadingSpinner /></div>;
  }

  if (!product) {
    return <div className="min-h-screen bg-background pt-24 text-center text-on-surface">Product not found.</div>;
  }

  const images = product.images && product.images.length > 0 ? product.images : [''];

  return (
    <div className="bg-background min-h-screen pt-24 pb-20">
      <div className="page-container">
        <Breadcrumb 
          items={[
            { label: 'Home', link: '/' },
            { label: 'Shop', link: '/shop' },
            { label: product.category?.name || 'Category', link: `/shop?category=${product.category?._id}` },
            { label: product.name }
          ]} 
        />

        <div className="flex flex-col lg:flex-row gap-12 mt-8">
          {/* Image Gallery */}
          <div className="lg:w-1/2 flex flex-col-reverse md:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible py-2 md:py-0 w-full md:w-24 flex-shrink-0">
              {images.map((img, index) => (
                <button 
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative aspect-[3/4] rounded-lg overflow-hidden border-2 transition-colors flex-shrink-0 w-20 md:w-full ${selectedImage === index ? 'border-primary-500' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <img 
                    src={img ? (img.startsWith('http') ? img : `http://localhost:3001${img}`) : 'https://via.placeholder.com/400x400?text=No+Image'} 
                    alt={`${product.name} thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/100x100?text=Img' }}
                  />
                </button>
              ))}
            </div>
            
            {/* Main Image */}
            <div className="relative flex-grow bg-white rounded-2xl overflow-hidden aspect-[3/4] md:aspect-auto">
              <motion.img 
                key={selectedImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                src={images[selectedImage] ? (images[selectedImage].startsWith('http') ? images[selectedImage] : `http://localhost:3001${images[selectedImage]}`) : 'https://via.placeholder.com/400x400?text=No+Image'} 
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(e) => { e.target.src = 'https://via.placeholder.com/600x800?text=No+Image' }}
              />
              {product.hasDiscount && (
                <div className="absolute top-4 left-4 badge-danger px-3 py-1 text-sm font-bold shadow-lg">
                  SALE
                </div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:w-1/2 space-y-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-on-surface mb-2">{product.name}</h1>
              <div className="flex items-center gap-4 mb-4">
                <StarRating rating={product.rating || 0} readOnly />
                <span className="text-gray-400 text-sm">({product.numReviews || 0} reviews)</span>
                <span className="text-gray-600">|</span>
                <span className="text-gray-400 text-sm">SKU: {product.sku || 'N/A'}</span>
              </div>
              
              <div className="flex items-end gap-3">
                {product.hasDiscount ? (
                  <>
                    <span className="text-3xl font-bold text-on-surface">₹{product.salePrice}</span>
                    <span className="text-xl text-gray-500 line-through mb-1">₹{product.price}</span>
                  </>
                ) : (
                  <span className="text-3xl font-bold text-on-surface">₹{product.price}</span>
                )}
              </div>
            </div>

            <p className="text-gray-300 leading-relaxed text-lg border-y border-2 border-black py-6">
              {product.description}
            </p>

            {/* Selectors */}
            <div className="space-y-6">
              {product.sizes && product.sizes.length > 0 && (
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold text-on-surface">Size</span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {product.sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-12 h-12 rounded-lg flex items-center justify-center font-medium transition-all ${selectedSize === size ? 'bg-primary-600 text-on-surface shadow-[0_0_15px_rgba(var(--primary-500),0.5)]' : 'bg-white text-gray-300 hover:bg-surface-container border border-2 border-black'}`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {product.colors && product.colors.length > 0 && (
                <div>
                  <span className="font-semibold text-on-surface block mb-2">Color</span>
                  <div className="flex flex-wrap gap-3">
                    {product.colors.map(color => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        title={color}
                        className={`w-10 h-10 rounded-full transition-all flex items-center justify-center ${selectedColor === color ? 'ring-2 ring-primary-500 ring-offset-2 ring-offset-background scale-110' : 'ring-1 ring-black hover:scale-110'}`}
                        style={{ backgroundColor: color.toLowerCase() }}
                      >
                        {/* Empty inner content for color dot */}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="pt-6 flex flex-wrap gap-4">
              <div className="flex items-center bg-white rounded-xl p-1 border border-2 border-black h-[52px]">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-full flex items-center justify-center text-gray-400 hover:text-on-surface"
                >
                  <HiOutlineMinus />
                </button>
                <span className="w-12 text-center font-semibold text-on-surface">{quantity}</span>
                <button 
                  onClick={() => setQuantity(Math.min(product.stock || 10, quantity + 1))}
                  className="w-10 h-full flex items-center justify-center text-gray-400 hover:text-on-surface"
                  disabled={quantity >= (product.stock || 10)}
                >
                  <HiOutlinePlus />
                </button>
              </div>

              <button 
                onClick={handleAddToCart}
                disabled={isAdding || product.stock === 0}
                className="flex-grow btn-primary rounded-xl h-[52px] flex items-center justify-center gap-2 text-lg font-semibold"
              >
                <HiOutlineShoppingCart className="w-6 h-6" />
                {isAdding ? 'Adding...' : product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>

              <button 
                onClick={handleAddToWishlist}
                className="w-[52px] h-[52px] flex items-center justify-center rounded-xl bg-white border border-2 border-black text-gray-400 hover:text-red-400 hover:border-red-400/50 hover:bg-red-400/10 transition-all"
                title="Add to Wishlist"
              >
                <HiOutlineHeart className="w-6 h-6" />
              </button>
            </div>
            
            <div className="text-sm text-gray-500 flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${product.stock > 0 ? 'bg-green-500' : 'bg-red-500'}`}></div>
              {product.stock > 0 ? `${product.stock} items in stock` : 'Currently out of stock'}
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-24">
          <h2 className="text-2xl font-bold mb-8 text-on-surface border-b border-2 border-black pb-4">Customer Reviews</h2>
          {reviews.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-6">
              {reviews.map(review => (
                <div key={review._id} className="glass-card p-6 rounded-2xl border border-2 border-black">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 bg-surface-container rounded-full flex items-center justify-center text-primary-400 font-bold">
                      {review.user?.name?.charAt(0) || 'U'}
                    </div>
                    <div>
                      <h4 className="font-semibold text-on-surface">{review.user?.name || 'User'}</h4>
                      <div className="flex items-center gap-2">
                        <StarRating rating={review.rating} size="sm" readOnly />
                        <span className="text-xs text-gray-500">{new Date(review.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-300">{review.comment}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 py-4">No reviews yet. Be the first to review this product!</p>
          )}
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-24">
            <h2 className="text-2xl font-bold mb-8 text-on-surface">You May Also Like</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(prod => (
                <ProductCard key={prod._id} product={prod} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
