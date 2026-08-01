import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineArrowRight } from 'react-icons/hi2';
import categoryService from '../../services/categoryService';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Breadcrumb from '../../components/common/Breadcrumb';
import { toast } from 'react-hot-toast';

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const { data } = await categoryService.getAll();
      setCategories(data || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
      toast.error('Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen pt-24 pb-20">
      <div className="page-container">
        <Breadcrumb items={[{ label: 'Home', link: '/' }, { label: 'Categories' }]} />
        
        <div className="mb-12 mt-6 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4 gradient-text inline-block"
          >
            All Categories
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            Explore our wide range of collections designed for style, comfort, and performance. Find exactly what you're looking for.
          </motion.p>
        </div>

        {categories.length > 0 ? (
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {categories.map((category) => (
              <motion.div key={category._id} variants={itemVariants}>
                <Link 
                  to={`/shop?category=${category.slug || category._id}`} 
                  className="block group relative rounded-2xl overflow-hidden glass-card aspect-[4/5] md:aspect-square"
                >
                  <img 
                    src={category.image ? (category.image.startsWith('http') ? category.image : `http://localhost:3001${category.image}`) : 'https://via.placeholder.com/600x800?text=Category'}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/600x800?text=Category' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <h2 className="text-2xl md:text-3xl font-bold text-on-surface mb-2 transform group-hover:-translate-y-2 transition-transform duration-300">
                      {category.name}
                    </h2>
                    {category.description && (
                      <p className="text-gray-300 text-sm mb-4 line-clamp-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:-translate-y-2 transition-all duration-300 delay-100">
                        {category.description}
                      </p>
                    )}
                    <span className="inline-flex items-center gap-2 text-primary-400 font-medium opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-150">
                      Shop Now <HiOutlineArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-2 border-black">
            <h3 className="text-2xl font-bold text-on-surface mb-2">No Categories Found</h3>
            <p className="text-gray-400 mb-6">Check back later for exciting new collections.</p>
            <Link to="/shop" className="btn-primary px-6 py-2 rounded-lg">Browse All Products</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoriesPage;
