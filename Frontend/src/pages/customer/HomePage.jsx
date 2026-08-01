import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineArrowRight } from 'react-icons/hi2';
import bannerService from '../../services/bannerService';
import categoryService from '../../services/categoryService';
import productService from '../../services/productService';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ProductCard from '../../components/common/ProductCard';
import { toast } from 'react-hot-toast';

const HomePage = () => {
  const [banners, setBanners] = useState([]);
  const [categories, setCategories] = useState([]);
  const [newProducts, setNewProducts] = useState([]);
  const [saleProducts, setSaleProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        const [bannersRes, categoriesRes, newProductsRes, saleProductsRes] = await Promise.all([
          bannerService.getActive().catch(() => ({ data: [] })),
          categoryService.getAll().catch(() => ({ data: [] })),
          productService.getAll({ sort: '-createdAt', limit: 8 }).catch(() => ({ data: { products: [] } })),
          productService.getAll({ hasDiscount: true, limit: 4 }).catch(() => ({ data: { products: [] } }))
        ]);

        setBanners(bannersRes.data || []);
        // Get up to 4 categories for featured
        setCategories((categoriesRes.data || []).slice(0, 4));
        setNewProducts(newProductsRes.data?.products || []);
        setSaleProducts(saleProductsRes.data?.products || []);
      } catch (error) {
        console.error('Error fetching home data:', error);
        toast.error('Failed to load home page data');
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <LoadingSpinner />
      </div>
    );
  }

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        {banners.length > 0 ? (
          <div className="absolute inset-0 w-full h-full">
            {/* Simple static banner for now if multiple, could add carousel logic */}
            <img 
              src={banners[0].image.startsWith('http') ? banners[0].image : `http://localhost:3001${banners[0].image}`}
              alt={banners[0].title}
              className="w-full h-full object-cover opacity-60"
              onError={(e) => { e.target.src = 'https://via.placeholder.com/1920x1080?text=Premium+Fashion' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
          </div>
        ) : (
          <div className="absolute inset-0 w-full h-full bg-white" />
        )}
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6 gradient-text"
          >
            {banners.length > 0 && banners[0].title ? banners[0].title : 'Discover Premium Style'}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto"
          >
            {banners.length > 0 && banners[0].subtitle ? banners[0].subtitle : 'Explore our latest collection of premium clothing designed for the modern trendsetter.'}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Link to={banners.length > 0 && banners[0].link ? banners[0].link : "/shop"} className="btn-primary px-8 py-3 text-lg rounded-full inline-flex items-center gap-2 group">
              Shop Now
              <HiOutlineArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Categories */}
      {categories.length > 0 && (
        <section className="py-20 page-container">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <h2 className="section-heading">Featured Categories</h2>
            <p className="text-gray-400">Curated collections for every occasion</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link to={`/shop?category=${category.slug || category._id}`} className="block group relative rounded-2xl overflow-hidden glass-card aspect-[3/4]">
                  <img 
                    src={category.image ? (category.image.startsWith('http') ? category.image : `http://localhost:3001${category.image}`) : 'https://via.placeholder.com/400x600?text=Category'}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/400x600?text=Category' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl font-bold text-on-surface mb-2">{category.name}</h3>
                    <span className="text-primary-400 flex items-center gap-2 opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                      Explore <HiOutlineArrowRight />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* New Arrivals */}
      {newProducts.length > 0 && (
        <section className="py-20 page-container bg-white/50">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="flex justify-between items-end mb-12"
          >
            <div>
              <h2 className="section-heading mb-2">New Arrivals</h2>
              <p className="text-gray-400">Fresh styles just landed</p>
            </div>
            <Link to="/shop" className="text-primary-400 hover:text-primary-300 hidden md:flex items-center gap-1 transition-colors">
              View All <HiOutlineArrowRight />
            </Link>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {newProducts.map((product, index) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Link to="/shop" className="btn-secondary w-full py-3 rounded-xl inline-block">
              View All Products
            </Link>
          </div>
        </section>
      )}

      {/* Sale Section */}
      {saleProducts.length > 0 && (
        <section className="py-20 page-container">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <h2 className="section-heading text-red-500">Flash Sale</h2>
            <p className="text-gray-400">Limited time offers on premium items</p>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {saleProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Newsletter Signup */}
      <section className="py-24 page-container">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="glass-card rounded-3xl p-8 md:p-16 text-center border border-2 border-black relative overflow-hidden"
        >
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary-600/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Our Newsletter</h2>
            <p className="text-gray-400 mb-8">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => { e.preventDefault(); toast.success('Subscribed successfully!'); }}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                required
                className="input-field flex-grow rounded-xl bg-white border-2 border-black"
              />
              <button type="submit" className="btn-primary rounded-xl px-6 py-3 whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default HomePage;
