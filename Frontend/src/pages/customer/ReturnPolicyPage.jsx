import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiOutlineArrowPath, HiOutlineCube, HiOutlineCreditCard, HiOutlineCheckCircle } from 'react-icons/hi2';

const ReturnPolicyPage = () => {
  const steps = [
    {
      icon: <HiOutlineCube />,
      title: "Initiate Return",
      desc: "Log into your account, go to Orders, and select the item(s) you wish to return within 14 days of delivery."
    },
    {
      icon: <HiOutlineArrowPath />,
      title: "Pack & Ship",
      desc: "Pack the items securely in original packaging. Attach the provided return label and drop it off at any authorized location."
    },
    {
      icon: <HiOutlineCheckCircle />,
      title: "Inspection",
      desc: "Once received, our team inspects the items to ensure they meet our return conditions."
    },
    {
      icon: <HiOutlineCreditCard />,
      title: "Refund Processed",
      desc: "If approved, your refund will be processed to the original payment method within 5-7 business days."
    }
  ];

  return (
    <div className="page-container py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-on-surface mb-4"
          >
            Returns & Refunds
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-on-surface-variant text-lg max-w-2xl mx-auto"
          >
            We want you to love your purchase. If you're not completely satisfied, we make it easy to return or exchange your items.
          </motion.p>
        </div>

        {/* Process Steps */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-on-surface mb-8 text-center">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 rounded-2xl text-center relative"
              >
                <div className="w-12 h-12 rounded-full bg-primary-900/50 text-primary-400 flex items-center justify-center text-2xl mx-auto mb-4">
                  {step.icon}
                </div>
                <h3 className="font-semibold text-on-surface mb-2">{step.title}</h3>
                <p className="text-sm text-on-surface-variant">{step.desc}</p>
                
                {/* Connector line for desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[60%] w-full h-[2px] bg-surface-container -z-10"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="glass-card p-8 md:p-10 rounded-3xl mb-12">
          <div className="prose prose-invert max-w-none prose-p:text-on-surface-variant prose-headings:text-on-surface">
            <h2 className="text-2xl font-bold mb-4">Eligibility for Returns</h2>
            <p>To be eligible for a return, your item must meet the following criteria:</p>
            <ul className="list-disc pl-6 space-y-2 mb-8">
              <li>Initiated within 14 days of receiving your order</li>
              <li>Unworn, unwashed, and in the same condition that you received it</li>
              <li>Must have all original tags attached</li>
              <li>Must be in the original packaging</li>
            </ul>

            <h2 className="text-2xl font-bold mb-4">Exceptions / Non-returnable items</h2>
            <p>Certain types of items cannot be returned due to hygiene and safety reasons:</p>
            <ul className="list-disc pl-6 space-y-2 mb-8">
              <li>Intimates, underwear, and swimwear (if hygiene seal is broken)</li>
              <li>Customized or personalized products</li>
              <li>Gift cards</li>
              <li>Final sale items (clearly marked on the product page)</li>
            </ul>

            <h2 className="text-2xl font-bold mb-4">Exchanges</h2>
            <p className="mb-8">
              The fastest way to ensure you get what you want is to return the item you have, and once the return is accepted, make a separate purchase for the new item. We do not offer direct exchanges at this time to ensure inventory accuracy.
            </p>

            <h2 className="text-2xl font-bold mb-4">Refund Timeline</h2>
            <p>
              We will notify you once we've received and inspected your return. If approved, you'll be automatically refunded on your original payment method. Please remember it can take some time for your bank or credit card company to process and post the refund too (typically 5-7 business days).
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-primary-900/20 border border-primary-900/50 rounded-2xl p-8">
          <h3 className="text-xl font-semibold text-on-surface mb-2">Need help with a return?</h3>
          <p className="text-on-surface-variant mb-6">Our customer support team is available Monday through Friday to assist you.</p>
          <Link to="/contact" className="btn-primary">
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ReturnPolicyPage;
