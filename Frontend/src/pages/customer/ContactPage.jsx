import React from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { HiOutlineEnvelope, HiOutlinePhone, HiOutlineMapPin, HiOutlineClock } from 'react-icons/hi2';

const ContactPage = () => {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = (data) => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        toast.success('Message sent successfully! We will get back to you soon.');
        reset();
        resolve();
      }, 1000);
    });
  };

  return (
    <div className="page-container py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-on-surface mb-4">Get in Touch</h1>
          <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
            Have a question about a product, order, or just want to say hi? 
            We'd love to hear from you. Fill out the form below and we'll be in touch.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            <div className="glass-card p-6 rounded-2xl flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-900/50 flex items-center justify-center shrink-0 text-primary-400">
                <HiOutlineEnvelope className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-on-surface mb-1">Email Us</h3>
                <p className="text-on-surface-variant text-sm mb-2">Our friendly team is here to help.</p>
                <a href="mailto:support@studiocommerce.com" className="text-primary-400 hover:text-primary-300 font-medium">
                  support@studiocommerce.com
                </a>
              </div>
            </div>

            <div className="glass-card p-6 rounded-2xl flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-900/50 flex items-center justify-center shrink-0 text-primary-400">
                <HiOutlineMapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-on-surface mb-1">Visit Us</h3>
                <p className="text-on-surface-variant text-sm mb-2">Come say hello at our headquarters.</p>
                <address className="text-on-surface-variant not-italic text-sm">
                  123 Tech Park, Phase 1<br />
                  Electronic City<br />
                  Bangalore, Karnataka 560100<br />
                  India
                </address>
              </div>
            </div>

            <div className="glass-card p-6 rounded-2xl flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-900/50 flex items-center justify-center shrink-0 text-primary-400">
                <HiOutlinePhone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-on-surface mb-1">Call Us</h3>
                <p className="text-on-surface-variant text-sm mb-2">Mon-Fri from 8am to 5pm IST.</p>
                <a href="tel:+919876543210" className="text-on-surface hover:text-primary-400 font-medium">
                  +91 98765 43210
                </a>
              </div>
            </div>

            <div className="glass-card p-6 rounded-2xl flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-900/50 flex items-center justify-center shrink-0 text-primary-400">
                <HiOutlineClock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-on-surface mb-1">Business Hours</h3>
                <div className="text-on-surface-variant text-sm space-y-1 mt-2">
                  <div className="flex justify-between">
                    <span>Monday - Friday:</span>
                    <span>9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday:</span>
                    <span>10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday:</span>
                    <span>Closed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="glass-card p-8 rounded-3xl">
              <h2 className="text-2xl font-bold text-on-surface mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-on-surface-variant mb-2">Full Name</label>
                    <input
                      type="text"
                      {...register('name', { required: 'Name is required' })}
                      className="input-field w-full"
                      placeholder="John Doe"
                    />
                    {errors.name && <p className="text-primary-500 text-xs mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface-variant mb-2">Email Address</label>
                    <input
                      type="email"
                      {...register('email', { 
                        required: 'Email is required',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Invalid email address"
                        }
                      })}
                      className="input-field w-full"
                      placeholder="john@example.com"
                    />
                    {errors.email && <p className="text-primary-500 text-xs mt-1">{errors.email.message}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-2">Subject</label>
                  <select
                    {...register('subject', { required: 'Subject is required' })}
                    className="input-field w-full"
                  >
                    <option value="">Select a topic...</option>
                    <option value="order">Order Inquiry</option>
                    <option value="product">Product Information</option>
                    <option value="return">Returns & Refunds</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.subject && <p className="text-primary-500 text-xs mt-1">{errors.subject.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-2">Message</label>
                  <textarea
                    {...register('message', { required: 'Message is required', minLength: { value: 20, message: 'Message must be at least 20 characters' } })}
                    className="input-field w-full min-h-[150px]"
                    placeholder="How can we help you today?"
                  ></textarea>
                  {errors.message && <p className="text-primary-500 text-xs mt-1">{errors.message.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full py-4 text-lg font-medium"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-16 glass-card h-[400px] rounded-3xl overflow-hidden relative">
          <div className="absolute inset-0 bg-white flex items-center justify-center flex-col text-on-surface-variant">
            <HiOutlineMapPin className="w-16 h-16 mb-4 text-on-surface-variant" />
            <p className="text-lg">Interactive Map View</p>
            <p className="text-sm mt-2">Bangalore, India HQ</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ContactPage;
