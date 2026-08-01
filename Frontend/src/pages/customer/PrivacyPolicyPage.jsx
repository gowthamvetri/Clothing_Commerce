import React from 'react';
import { motion } from 'framer-motion';

const PrivacyPolicyPage = () => {
  const lastUpdated = "August 15, 2023";

  return (
    <div className="page-container py-12">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-on-surface mb-4">Privacy Policy</h1>
          <p className="text-on-surface-variant">Last Updated: {lastUpdated}</p>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-12">
          {/* Table of Contents - Sticky Sidebar */}
          <div className="md:w-1/4 hidden md:block">
            <div className="sticky top-24 glass-card p-6 rounded-2xl">
              <h3 className="font-semibold text-on-surface mb-4 uppercase tracking-wider text-sm">Contents</h3>
              <ul className="space-y-3 text-sm text-on-surface-variant">
                <li><a href="#information-collection" className="hover:text-primary-400 transition-colors">1. Information Collection</a></li>
                <li><a href="#use-of-information" className="hover:text-primary-400 transition-colors">2. Use of Information</a></li>
                <li><a href="#data-security" className="hover:text-primary-400 transition-colors">3. Data Security</a></li>
                <li><a href="#cookies" className="hover:text-primary-400 transition-colors">4. Cookies</a></li>
                <li><a href="#third-parties" className="hover:text-primary-400 transition-colors">5. Third Parties</a></li>
                <li><a href="#your-rights" className="hover:text-primary-400 transition-colors">6. Your Rights</a></li>
                <li><a href="#changes" className="hover:text-primary-400 transition-colors">7. Changes to Policy</a></li>
                <li><a href="#contact" className="hover:text-primary-400 transition-colors">8. Contact Us</a></li>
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
              At StudioCommerce, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or make a purchase.
            </p>

            <section id="information-collection" className="mb-10 scroll-mt-24">
              <h2 className="text-2xl font-bold mb-4">1. Information Collection</h2>
              <p>We collect information that you provide directly to us when you create an account, make a purchase, or contact customer support. This may include:</p>
              <ul className="list-disc pl-6 space-y-2 mt-4 text-on-surface-variant">
                <li>Name and contact data (email address, phone number)</li>
                <li>Shipping and billing addresses</li>
                <li>Payment information (processed securely through our payment providers)</li>
                <li>Account credentials</li>
                <li>Purchase history and saved items</li>
              </ul>
            </section>

            <section id="use-of-information" className="mb-10 scroll-mt-24">
              <h2 className="text-2xl font-bold mb-4">2. Use of Information</h2>
              <p>We use the information we collect to:</p>
              <ul className="list-disc pl-6 space-y-2 mt-4 text-on-surface-variant">
                <li>Process and fulfill your orders</li>
                <li>Communicate with you about orders, products, services, and promotions</li>
                <li>Maintain and improve our website and services</li>
                <li>Detect, investigate, and prevent fraudulent transactions</li>
                <li>Personalize your shopping experience</li>
              </ul>
            </section>

            <section id="data-security" className="mb-10 scroll-mt-24">
              <h2 className="text-2xl font-bold mb-4">3. Data Security</h2>
              <p>We implement appropriate technical and organizational security measures designed to protect the security of any personal information we process. However, please also remember that we cannot guarantee that the internet itself is 100% secure. Although we will do our best to protect your personal information, transmission of personal information to and from our services is at your own risk.</p>
            </section>

            <section id="cookies" className="mb-10 scroll-mt-24">
              <h2 className="text-2xl font-bold mb-4">4. Cookies and Tracking</h2>
              <p>We use cookies and similar tracking technologies to track activity on our website and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our service.</p>
            </section>

            <section id="third-parties" className="mb-10 scroll-mt-24">
              <h2 className="text-2xl font-bold mb-4">5. Third-Party Sharing</h2>
              <p>We may share your information with third-party vendors, service providers, contractors, or agents who perform services for us or on our behalf. These include:</p>
              <ul className="list-disc pl-6 space-y-2 mt-4 text-on-surface-variant">
                <li>Payment processors</li>
                <li>Shipping and delivery partners</li>
                <li>Data analytics services</li>
                <li>Marketing and advertising partners</li>
              </ul>
            </section>

            <section id="your-rights" className="mb-10 scroll-mt-24">
              <h2 className="text-2xl font-bold mb-4">6. Your Rights</h2>
              <p>Depending on your location, you may have certain rights regarding your personal information, including:</p>
              <ul className="list-disc pl-6 space-y-2 mt-4 text-on-surface-variant">
                <li>The right to access your personal data</li>
                <li>The right to rectify inaccurate data</li>
                <li>The right to request deletion of your data</li>
                <li>The right to opt-out of marketing communications</li>
              </ul>
            </section>

            <section id="changes" className="mb-10 scroll-mt-24">
              <h2 className="text-2xl font-bold mb-4">7. Changes to This Policy</h2>
              <p>We may update this privacy policy from time to time in order to reflect changes to our practices or for other operational, legal, or regulatory reasons. The updated version will be indicated by an updated "Last Updated" date at the top of this policy.</p>
            </section>

            <section id="contact" className="mb-10 scroll-mt-24">
              <h2 className="text-2xl font-bold mb-4">8. Contact Us</h2>
              <p>If you have questions or comments about this policy, you may email us at <a href="mailto:privacy@studiocommerce.com" className="text-primary-400 hover:underline">privacy@studiocommerce.com</a> or by post to:</p>
              <p className="mt-4 text-on-surface-variant italic">
                StudioCommerce Privacy Team<br />
                123 Tech Park, Phase 1<br />
                Bangalore, Karnataka 560100<br />
                India
              </p>
            </section>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
