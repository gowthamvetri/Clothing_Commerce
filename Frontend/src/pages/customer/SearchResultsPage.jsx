import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineMagnifyingGlass } from 'react-icons/hi2';
import productService from '../../services/productService';
import ProductCard from '../../components/common/ProductCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Pagination from '../../components/common/Pagination';
import EmptyState from '../../components/common/EmptyState';
import { toast } from 'react-hot-toast';

const SearchResultsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const currentPage = parseInt(searchParams.get('page') || '1', 10);
  const currentSort = searchParams.get('sort') || '-createdAt';

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  useEffect(() => {
    if (query) {
      fetchSearchResults();
    } else {
      setProducts([]);
      setLoading(false);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [query, currentPage, currentSort]);

  const fetchSearchResults = async () => {
    try {
      setLoading(true);
      const { data } = await productService.getAll({
        search: query,
        page: currentPage,
        sort: currentSort,
        limit: 12
      });
      
      setProducts(data.products || []);
      setTotalPages(data.totalPages || 1);
      setTotalProducts(data.totalProducts || 0);
    } catch (error) {
      console.error('Search error:', error);
      toast.error('Failed to perform search');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSortChange = (e) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('sort', e.target.value);
    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  const handlePageChange = (page) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('page', page.toString());
    setSearchParams(newParams);
  };

  return (
    <div className="bg-background min-h-screen pt-24 pb-20">
      <div className="page-container">
        
        {/* Search Header */}
        <div className="mb-10 border-b border-2 border-black pb-8">
          <h1 className="text-3xl font-bold text-on-surface flex items-center gap-3">
            <HiOutlineMagnifyingGlass className="text-primary-500" />
            Search Results
          </h1>
          {query ? (
            <p className="text-gray-400 mt-2 text-lg">
              Showing {totalProducts} {totalProducts === 1 ? 'result' : 'results'} for <span className="text-on-surface font-medium">"{query}"</span>
            </p>
          ) : (
            <p className="text-gray-400 mt-2 text-lg">Please enter a search term.</p>
          )}
        </div>

        {query ? (
          loading ? (
            <div className="py-20 flex justify-center">
              <LoadingSpinner size="lg" />
            </div>
          ) : products.length > 0 ? (
            <>
              {/* Toolbar */}
              <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-xl border border-2 border-black">
                <span className="text-sm text-gray-400">
                  Page {currentPage} of {totalPages}
                </span>
                
                <div className="flex items-center gap-3">
                  <label htmlFor="sort" className="text-sm text-gray-400">Sort by:</label>
                  <select
                    id="sort"
                    value={currentSort}
                    onChange={handleSortChange}
                    className="bg-white border border-2 border-black rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-primary-500 text-on-surface"
                  >
                    <option value="-createdAt">Newest Arrivals</option>
                    <option value="price">Price: Low to High</option>
                    <option value="-price">Price: High to Low</option>
                    <option value="-rating">Top Rated</option>
                  </select>
                </div>
              </div>

              {/* Product Grid */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
              >
                {products.map((product, index) => (
                  <motion.div
                    key={product._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </motion.div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-12 flex justify-center">
                  <Pagination 
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                  />
                </div>
              )}
            </>
          ) : (
            <EmptyState 
              title="No products found"
              message={`We couldn't find anything matching "${query}". Try different keywords or browse our categories.`}
              action={() => {}} // Could be a link but we use actionText normally with router Link directly below if needed
            >
              <div className="mt-6">
                <Link to="/shop" className="btn-primary px-6 py-2 rounded-lg">Browse All Products</Link>
              </div>
            </EmptyState>
          )
        ) : (
          <div className="text-center py-20">
            <HiOutlineMagnifyingGlass className="w-16 h-16 text-surface-container mx-auto mb-4" />
            <h2 className="text-xl text-gray-400 mb-6">Start searching to see results</h2>
            <Link to="/shop" className="btn-secondary px-6 py-2 rounded-lg">Go to Shop</Link>
          </div>
        )}
        
      </div>
    </div>
  );
};

export default SearchResultsPage;
