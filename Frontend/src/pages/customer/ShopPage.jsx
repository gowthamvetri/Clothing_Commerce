import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineFunnel, HiOutlineSquares2X2, HiOutlineBars4, HiOutlineXMark } from 'react-icons/hi2';
import productService from '../../services/productService';
import categoryService from '../../services/categoryService';
import ProductCard from '../../components/common/ProductCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Pagination from '../../components/common/Pagination';
import EmptyState from '../../components/common/EmptyState';
import PageBanner from '../../components/common/PageBanner';
import { toast } from 'react-hot-toast';

import shopIllustration from '../../assets/illustrations/shop_illustration.jpg';

const ShopPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  
  // View states
  const [viewMode, setViewMode] = useState('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Filters state based on URL
  const currentCategory = searchParams.get('category') || '';
  const currentSort = searchParams.get('sort') || '-createdAt';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const currentPage = parseInt(searchParams.get('page') || '1', 10);
  const searchQuery = searchParams.get('search') || '';

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts();
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [searchParams]);

  const fetchCategories = async () => {
    try {
      const { data } = await categoryService.getAll();
      setCategories(data || []);
    } catch (error) {
      console.error('Failed to fetch categories', error);
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = Object.fromEntries([...searchParams]);
      const { data } = await productService.getAll({
        ...params,
        limit: 12
      });
      setProducts(data.products || []);
      setTotalPages(data.totalPages || 1);
      setTotalProducts(data.totalProducts || 0);
    } catch (error) {
      console.error('Failed to fetch products', error);
      toast.error('Failed to load products');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    // Reset page when filter changes
    if (key !== 'page') {
      newParams.set('page', '1');
    }
    setSearchParams(newParams);
  };

  const handlePriceSubmit = (e) => {
    e.preventDefault();
    const min = e.target.minPrice.value;
    const max = e.target.maxPrice.value;
    const newParams = new URLSearchParams(searchParams);
    if (min) newParams.set('minPrice', min);
    else newParams.delete('minPrice');
    
    if (max) newParams.set('maxPrice', max);
    else newParams.delete('maxPrice');
    
    newParams.set('page', '1');
    setSearchParams(newParams);
    if (window.innerWidth < 768) setIsFilterOpen(false);
  };

  const clearFilters = () => {
    setSearchParams({});
    if (window.innerWidth < 768) setIsFilterOpen(false);
  };

  const FilterSidebar = () => (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold mb-4 text-on-surface">Categories</h3>
        <ul className="space-y-2">
          <li>
            <button
              onClick={() => handleFilterChange('category', '')}
              className={`w-full text-left px-2 py-1.5 rounded transition-colors ${!currentCategory ? 'bg-primary-500/20 text-primary-400' : 'text-gray-400 hover:text-on-surface hover:bg-white'}`}
            >
              All Categories
            </button>
          </li>
          {categories.map((cat) => (
            <li key={cat._id}>
              <button
                onClick={() => handleFilterChange('category', cat.slug || cat._id)}
                className={`w-full text-left px-3 py-2 rounded-lg transition-all font-bold border-2 ${currentCategory === (cat.slug || cat._id) ? 'bg-primary border-black text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]' : 'border-transparent text-on-surface-variant hover:border-black hover:text-on-surface hover:bg-surface-container'}`}
              >
                {cat.name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4 text-on-surface">Price Range</h3>
        <form onSubmit={handlePriceSubmit} className="space-y-4">
          <div className="flex items-center gap-2">
            <input
              type="number"
              name="minPrice"
              defaultValue={minPrice}
              placeholder="Min"
              className="input-field w-full px-3 py-2"
              min="0"
            />
            <span className="text-gray-500">-</span>
            <input
              type="number"
              name="maxPrice"
              defaultValue={maxPrice}
              placeholder="Max"
              className="input-field w-full px-3 py-2"
              min="0"
            />
          </div>
          <button type="submit" className="btn-secondary w-full py-2">Apply Range</button>
        </form>
      </div>

      <button onClick={clearFilters} className="text-red-400 text-sm hover:text-red-300 w-full text-center py-2 border border-red-500/30 rounded-lg hover:bg-red-500/10 transition-colors">
        Clear All Filters
      </button>
    </div>
  );

  return (
    <div className="bg-surface min-h-screen pt-24 pb-12 relative">
      <div className="page-container relative z-10">
        {/* Header Area */}
        <PageBanner 
          title="Shop Collection"
          description={searchQuery ? `Search results for "${searchQuery}"` : "Discover our latest styles and exclusive designs tailored just for you."}
          illustration={shopIllustration}
          backgroundColor="bg-primary-container"
          textColor="text-black"
        />

        <div className="flex flex-col md:flex-row gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden md:block w-72 flex-shrink-0">
            <div className="sticky top-24 bg-white p-6 rounded-[24px] border-4 border-black shadow-brutal-lg">
              <FilterSidebar />
            </div>
          </aside>

          {/* Mobile Filter Drawer */}
          <AnimatePresence>
            {isFilterOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsFilterOpen(false)}
                  className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm"
                />
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '-100%' }}
                  transition={{ type: 'tween', duration: 0.3 }}
                  className="fixed inset-y-0 left-0 w-4/5 max-w-sm bg-white border-r border-2 border-black z-50 p-6 overflow-y-auto shadow-2xl"
                >
                  <div className="flex justify-between items-center mb-8">
                    <h2 className="text-xl font-bold">Filters</h2>
                    <button onClick={() => setIsFilterOpen(false)} className="p-2 bg-white rounded-full hover:bg-surface-container">
                      <HiOutlineXMark className="w-5 h-5" />
                    </button>
                  </div>
                  <FilterSidebar />
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Main Content */}
          <main className="flex-grow">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8 bg-white p-4 rounded-2xl border-4 border-black shadow-brutal-sm">
              <button 
                onClick={() => setIsFilterOpen(true)}
                className="md:hidden flex items-center gap-2 btn-secondary px-4 py-2"
              >
                <HiOutlineFunnel /> Filters
              </button>

              <div className="text-sm text-gray-400 hidden sm:block">
                Showing {products.length} of {totalProducts} products
              </div>

              <div className="flex items-center gap-4 ml-auto">
                <div className="flex items-center gap-2">
                  <label htmlFor="sort" className="text-sm text-gray-400 hidden sm:inline">Sort by:</label>
                  <select
                    id="sort"
                    value={currentSort}
                    onChange={(e) => handleFilterChange('sort', e.target.value)}
                    className="bg-white border border-2 border-black rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary-500"
                  >
                    <option value="-createdAt">Newest</option>
                    <option value="price">Price: Low to High</option>
                    <option value="-price">Price: High to Low</option>
                    <option value="-rating">Top Rated</option>
                  </select>
                </div>

                <div className="hidden sm:flex items-center gap-1 bg-white rounded-lg p-1 border border-2 border-black">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-1.5 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-surface-container text-primary-400' : 'text-gray-500 hover:text-on-surface'}`}
                  >
                    <HiOutlineSquares2X2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-1.5 rounded-md transition-colors ${viewMode === 'list' ? 'bg-surface-container text-primary-400' : 'text-gray-500 hover:text-on-surface'}`}
                  >
                    <HiOutlineBars4 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            {loading ? (
              <div className="flex justify-center py-20">
                <LoadingSpinner size="lg" />
              </div>
            ) : products.length > 0 ? (
              <>
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}
                >
                  {products.map((product) => (
                    <ProductCard 
                      key={product._id} 
                      product={product} 
                      className={viewMode === 'list' ? 'flex flex-row h-48' : ''} 
                    />
                  ))}
                </motion.div>
                
                {totalPages > 1 && (
                  <div className="mt-12 flex justify-center">
                    <Pagination 
                      currentPage={currentPage}
                      totalPages={totalPages}
                      onPageChange={(page) => handleFilterChange('page', page.toString())}
                    />
                  </div>
                )}
              </>
            ) : (
              <EmptyState 
                title="No products found"
                message="Try adjusting your filters or search query"
                action={() => clearFilters()}
                actionText="Clear Filters"
              />
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
