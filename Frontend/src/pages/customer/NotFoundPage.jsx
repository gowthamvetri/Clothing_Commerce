import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { HiOutlineMagnifyingGlass, HiArrowLeft, HiHome } from 'react-icons/hi2';

const NotFoundPage = () => {
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const query = e.target.search.value;
    if (query.trim()) {
      navigate(`/products?search=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center">
        {/* Creative 404 Illustration */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, type: 'spring' }}
          className="relative mb-8"
        >
          <h1 className="text-9xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-400 drop-shadow-sm">
            404
          </h1>
          <motion.div
            animate={{ 
              y: [0, -15, 0],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              repeat: Infinity,
              duration: 4,
              ease: "easeInOut"
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-6xl"
          >
            🛸
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-3xl font-bold text-on-surface mb-4">Page Not Found</h2>
          <p className="text-on-surface-variant mb-8">
            Oops! The page you are looking for seems to have drifted into cyberspace. Let's get you back on track.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="relative mb-8">
            <input
              type="text"
              name="search"
              placeholder="Search for products..."
              className="w-full bg-white border border-2 border-black rounded-full py-4 pl-6 pr-14 text-on-surface focus:outline-none focus:border-primary-500 transition-colors"
            />
            <button 
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center text-on-surface hover:bg-primary-500 transition-colors"
            >
              <HiOutlineMagnifyingGlass className="w-5 h-5" />
            </button>
          </form>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate(-1)}
              className="btn-secondary flex items-center justify-center gap-2"
            >
              <HiArrowLeft className="w-5 h-5" /> Go Back
            </button>
            <Link 
              to="/"
              className="btn-primary flex items-center justify-center gap-2"
            >
              <HiHome className="w-5 h-5" /> Back to Home
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFoundPage;
