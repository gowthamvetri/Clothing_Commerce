import React from 'react';
import { motion } from 'framer-motion';

const TermsPage = () => {
  const lastUpdated = "September 1, 2023";

  return (
    <div className="page-container py-12">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-on-surface mb-4">Terms of Service</h1>
          <p className="text-on-surface-variant">Last Updated: {lastUpdated}</p>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-12">
          {/* Table of Contents - Sticky Sidebar */}
          <div className="md:w-1/4 hidden md:block">
            <div className="sticky top-24 glass-card p-6 rounded-2xl">
              <h3 className="font-semibold text-on-surface mb-4 uppercase tracking-wider text-sm">Contents</h3>
              <ul className="space-y-3 text-sm text-on-surface-variant">
                <li><a href="#acceptance" className="hover:text-primary-400 transition-colors">1. Acceptance</a></li>
                <li><a href="#account" className="hover:text-primary-400 transition-colors">2. User Accounts</a></li>
                <li><a href="#products" className="hover:text-primary-400 transition-colors">3. Products & Services</a></li>
                <li><a href="#pricing" className="hover:text-primary-400 transition-colors">4. Pricing & Payment</a></li>
                <li><a href="#shipping" className="hover:text-primary-400 transition-colors">5. Shipping & Delivery</a></li>
                <li><a href="#returns" className="hover:text-primary-400 transition-colors">6. Returns & Refunds</a></li>
                <li><a href="#intellectual" className="hover:text-primary-400 transition-colors">7. Intellectual Property</a></li>
                <li><a href="#limitation" className="hover:text-primary-400 transition-colors">8. Limitation of Liability</a></li>
                <li><a href="#governing" className="hover:text-primary-400 transition-colors">9. Governing Law</a></li>
              </ul>
            </div>
          </div>

          {/* Main Content */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="md:w-3/4 prose prose-invert prose-p:text-on-surface-variant prose-headings:text-on-surface max-w-none"
          >
            <p className="lead text-lg text-on-surface-variant mb-8">
              Welcome to StudioCommerce. These Terms of Service outline the rules and regulations for the use of our website and services.
            </p>

            <section id="acceptance" className="mb-10 scroll-mt-24">
              <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
              <p>By accessing this website, we assume you accept these terms and conditions. Do not continue to use StudioCommerce if you do not agree to take all of the terms and conditions stated on this page.</p>
            </section>

            <section id="account" className="mb-10 scroll-mt-24">
              <h2 className="text-2xl font-bold mb-4">2. User Accounts</h2>
              <p>When you create an account with us, you must provide information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account.</p>
              <p>You are responsible for safeguarding the password that you use to access the service and for any activities or actions under your password.</p>
            </section>

            <section id="products" className="mb-10 scroll-mt-24">
              <h2 className="text-2xl font-bold mb-4">3. Products and Services</h2>
              <p>Certain products or services may be available exclusively online through the website. These products or services may have limited quantities and are subject to return or exchange only according to our Return Policy.</p>
              <p>We have made every effort to display as accurately as possible the colors and images of our products that appear at the store. We cannot guarantee that your computer monitor's display of any color will be accurate.</p>
            </section>

            <section id="pricing" className="mb-10 scroll-mt-24">
              <h2 className="text-2xl font-bold mb-4">4. Pricing and Payment</h2>
              <p>Prices for our products are subject to change without notice. We reserve the right at any time to modify or discontinue the Service (or any part or content thereof) without notice at any time.</p>
              <p>We shall not be liable to you or to any third-party for any modification, price change, suspension or discontinuance of the Service.</p>
            </section>

            <section id="shipping" className="mb-10 scroll-mt-24">
              <h2 className="text-2xl font-bold mb-4">5. Shipping and Delivery</h2>
              <p>Shipping costs and delivery estimates are provided at checkout. Please note that these are estimates and not guarantees. We are not responsible for delays caused by customs, weather, or other factors outside our control.</p>
            </section>

            <section id="returns" className="mb-10 scroll-mt-24">
              <h2 className="text-2xl font-bold mb-4">6. Returns and Refunds</h2>
              <p>Our Return & Refund Policy provides detailed information about your options and procedures for returning products. Please review it carefully.</p>
            </section>

            <section id="intellectual" className="mb-10 scroll-mt-24">
              <h2 className="text-2xl font-bold mb-4">7. Intellectual Property</h2>
              <p>The Service and its original content, features and functionality are and will remain the exclusive property of StudioCommerce and its licensors. The Service is protected by copyright, trademark, and other laws of both the India and foreign countries.</p>
            </section>

            <section id="limitation" className="mb-10 scroll-mt-24">
              <h2 className="text-2xl font-bold mb-4">8. Limitation of Liability</h2>
              <p>In no event shall StudioCommerce, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.</p>
            </section>

            <section id="governing" className="mb-10 scroll-mt-24">
              <h2 className="text-2xl font-bold mb-4">9. Governing Law</h2>
              <p>These Terms shall be governed and construed in accordance with the laws of India, without regard to its conflict of law provisions.</p>
              <p>Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights. If any provision of these Terms is held to be invalid or unenforceable by a court, the remaining provisions of these Terms will remain in effect.</p>
            </section>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;
