import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineChevronDown, HiOutlineMagnifyingGlass, HiOutlineChatBubbleLeftRight } from 'react-icons/hi2';
import { Link } from 'react-router-dom';

const faqs = [
  {
    category: 'Orders',
    items: [
      { q: "How do I track my order?", a: "Once your order ships, you'll receive a confirmation email with tracking information. You can also track your order by logging into your account and visiting the 'Orders' section." },
      { q: "Can I modify or cancel my order?", a: "We process orders quickly, but if you contact us within 1 hour of placing your order, we may be able to modify or cancel it. After that time, we cannot guarantee changes can be made." },
      { q: "What should I do if I receive a defective item?", a: "We're sorry for the inconvenience! Please contact our customer support team within 48 hours of receiving your order with photos of the defect, and we'll arrange a replacement or refund." }
    ]
  },
  {
    category: 'Shipping',
    items: [
      { q: "How much is shipping?", a: "Standard shipping is free for orders over ₹999. For orders under ₹999, standard shipping is ₹99. Express shipping options are available at checkout starting at ₹199." },
      { q: "Do you ship internationally?", a: "Currently, we only ship within India. We are working on expanding our delivery network to international destinations soon." },
      { q: "How long will my order take to arrive?", a: "Standard delivery takes 3-5 business days. Express delivery takes 1-2 business days. Rural areas may require additional transit time." }
    ]
  },
  {
    category: 'Returns',
    items: [
      { q: "What is your return policy?", a: "We offer a hassle-free 14-day return policy for most items. Items must be unworn, unwashed, and have original tags attached." },
      { q: "How long does a refund take?", a: "Once we receive your return, it takes 2-3 business days to process. The refund will be credited to your original payment method within 5-7 business days, depending on your bank." },
      { q: "Are return shipping costs covered?", a: "For defective items or incorrect orders, we cover return shipping. For change-of-mind returns, a nominal return shipping fee of ₹50 will be deducted from your refund." }
    ]
  },
  {
    category: 'Payment',
    items: [
      { q: "What payment methods do you accept?", a: "We accept all major credit/debit cards (Visa, Mastercard, RuPay), UPI, Net Banking, and select wallets." },
      { q: "Is it safe to use my credit card on your site?", a: "Absolutely. We use industry-standard SSL encryption to protect your personal and payment information. We do not store your full credit card details on our servers." },
      { q: "Can I use multiple promo codes?", a: "Currently, only one promotional code can be applied per order. However, promo codes can often be used on items that are already on sale, unless otherwise stated." }
    ]
  }
];

const FAQPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [openItems, setOpenItems] = useState({});

  const toggleItem = (categoryIndex, itemIndex) => {
    const key = `${categoryIndex}-${itemIndex}`;
    setOpenItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Filter FAQs based on search and category
  const filteredFaqs = faqs.map((cat, catIdx) => {
    if (activeCategory !== 'All' && activeCategory !== cat.category) return null;
    
    const matchingItems = cat.items.filter(
      item => 
        item.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
        item.a.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (matchingItems.length === 0) return null;

    return { ...cat, originalIndex: catIdx, items: matchingItems };
  }).filter(Boolean);

  const categories = ['All', ...faqs.map(f => f.category)];

  return (
    <div className="page-container py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-on-surface mb-4"
          >
            Frequently Asked Questions
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-on-surface-variant text-lg mb-8"
          >
            Find answers to common questions about our products, shipping, returns, and more.
          </motion.p>

          {/* Search */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="relative max-w-xl mx-auto"
          >
            <HiOutlineMagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant w-6 h-6" />
            <input
              type="text"
              placeholder="Search for answers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-2 border-black rounded-full py-4 pl-12 pr-6 text-on-surface focus:outline-none focus:border-primary-500 transition-colors"
            />
          </motion.div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat 
                  ? 'bg-primary-600 text-on-surface' 
                  : 'bg-white text-on-surface-variant hover:bg-surface-container'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-8">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((category) => (
              <div key={category.category} className="mb-8">
                <h2 className="text-2xl font-bold text-on-surface mb-6 border-b border-2 border-black pb-2">
                  {category.category}
                </h2>
                <div className="space-y-4">
                  {category.items.map((item, itemIdx) => {
                    // Use index based on filtered items but keep keys stable
                    const key = `${category.category}-${item.q}`;
                    const isOpen = openItems[key];
                    
                    return (
                      <div key={key} className="glass-card rounded-xl overflow-hidden">
                        <button
                          onClick={() => setOpenItems(prev => ({ ...prev, [key]: !prev[key] }))}
                          className="w-full px-6 py-4 flex justify-between items-center text-left focus:outline-none"
                        >
                          <span className="font-medium text-on-surface pr-4">{item.q}</span>
                          <motion.div
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                            className="text-on-surface-variant shrink-0"
                          >
                            <HiOutlineChevronDown className="w-5 h-5" />
                          </motion.div>
                        </button>
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="px-6 pb-5 text-on-surface-variant leading-relaxed border-t border-2 border-black/50 pt-4">
                                {item.a}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-on-surface-variant text-lg">No FAQs found matching "{searchQuery}"</p>
              <button 
                onClick={() => setSearchQuery('')}
                className="mt-4 text-primary-400 hover:underline"
              >
                Clear search
              </button>
            </div>
          )}
        </div>

        {/* Contact CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 glass-card p-8 rounded-2xl text-center"
        >
          <div className="w-16 h-16 bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-4 text-primary-400">
            <HiOutlineChatBubbleLeftRight className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold text-on-surface mb-2">Still have questions?</h3>
          <p className="text-on-surface-variant mb-6">If you couldn't find the answer you're looking for, our support team is here to help.</p>
          <Link to="/contact" className="btn-primary inline-block">
            Contact Support
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default FAQPage;
