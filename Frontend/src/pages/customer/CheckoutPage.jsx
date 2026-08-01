import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { HiOutlineMapPin, HiOutlineCreditCard, HiOutlineDocumentCheck, HiCheck } from 'react-icons/hi2';
import toast from 'react-hot-toast';
import useCartStore from '../../store/cartStore';
import useAuthStore from '../../store/authStore';
import addressService from '../../services/addressService';
import orderService from '../../services/orderService';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const steps = [
  { id: 1, name: 'Shipping', icon: HiOutlineMapPin },
  { id: 2, name: 'Payment', icon: HiOutlineCreditCard },
  { id: 3, name: 'Review', icon: HiOutlineDocumentCheck }
];

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { items, getSubtotal, getTotal, discount, clearCart } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('COD');
  
  const { register, handleSubmit, formState: { errors }, setValue, reset } = useForm();

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error('Please login to continue checkout');
      navigate('/login');
      return;
    }
    if (items.length === 0) {
      navigate('/cart');
      return;
    }
    fetchAddresses();
  }, [isAuthenticated, items.length, navigate]);

  const fetchAddresses = async () => {
    try {
      setLoading(true);
      const { data } = await addressService.getAll();
      const addrList = data.data || [];
      setAddresses(addrList);
      const defaultAddr = addrList.find(a => a.isDefault);
      if (defaultAddr) {
        setSelectedAddressId(defaultAddr._id);
        populateForm(defaultAddr);
      } else if (addrList.length > 0) {
        setSelectedAddressId(addrList[0]._id);
        populateForm(addrList[0]);
      }
    } catch (error) {
      console.error('Failed to fetch addresses', error);
    } finally {
      setLoading(false);
    }
  };

  const populateForm = (addr) => {
    setValue('fullName', addr.fullName);
    setValue('phone', addr.phone);
    setValue('addressLine1', addr.addressLine1);
    setValue('addressLine2', addr.addressLine2 || '');
    setValue('city', addr.city);
    setValue('state', addr.state);
    setValue('pincode', addr.pincode);
    setValue('country', addr.country || 'India');
  };

  const handleAddressSelect = (addr) => {
    setSelectedAddressId(addr._id);
    populateForm(addr);
  };

  const onAddressSubmit = async (data) => {
    // If user created a new address implicitly or we just proceed with form data
    setCurrentStep(2);
  };

  const handlePlaceOrder = async (data) => {
    try {
      setLoading(true);
      
      const subtotal = getSubtotal();
      const shipping = subtotal > 999 ? 0 : 99;
      
      const orderData = {
        items: items.map(i => ({
          product: i.product,
          quantity: i.quantity,
          price: i.price
        })),
        shippingAddress: {
          fullName: data.fullName,
          phone: data.phone,
          addressLine1: data.addressLine1,
          addressLine2: data.addressLine2,
          city: data.city,
          state: data.state,
          pincode: data.pincode,
          country: data.country || 'India'
        },
        paymentMethod,
        itemsPrice: subtotal,
        shippingPrice: shipping,
        totalPrice: getTotal() + shipping,
        discount
      };

      const response = await orderService.create(orderData);
      const orderId = response.data?.data?._id;
      
      clearCart();
      toast.success('Order placed successfully!');
      
      if (paymentMethod === 'Card' || paymentMethod === 'UPI') {
         // Simulate payment redirection
         navigate('/payment', { state: { orderId, amount: orderData.totalPrice, method: paymentMethod } });
      } else {
         navigate(`/order-confirmation/${orderId}`);
      }
      
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  const subtotal = getSubtotal();
  const shipping = subtotal > 999 ? 0 : 99;
  const finalTotal = getTotal() + shipping;

  if (loading && currentStep === 1 && addresses.length === 0) {
    return <div className="page-container min-h-screen pt-24 flex justify-center"><LoadingSpinner /></div>;
  }

  return (
    <div className="page-container min-h-screen pt-24 pb-12 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Progress Stepper */}
        <div className="mb-12">
          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-white -z-10 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-primary-500 transition-all duration-500 ease-in-out"
                initial={{ width: '0%' }}
                animate={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
              />
            </div>
            
            {steps.map((step) => (
              <div key={step.id} className="flex flex-col items-center">
                <div 
                  className={`w-12 h-12 rounded-full flex items-center justify-center border-4 ${
                    currentStep >= step.id 
                      ? 'bg-primary-500 border-2 border-black text-on-surface' 
                      : 'bg-white border-2 border-black text-on-surface-variant'
                  } transition-colors duration-300 z-10`}
                >
                  {currentStep > step.id ? <HiCheck className="w-6 h-6" /> : <step.icon className="w-6 h-6" />}
                </div>
                <span className={`mt-2 text-sm font-medium ${
                  currentStep >= step.id ? 'text-primary-400' : 'text-on-surface-variant'
                }`}>
                  {step.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-2 border-black shadow-2xl">
          <form onSubmit={handleSubmit(currentStep === 3 ? handlePlaceOrder : onAddressSubmit)}>
            <AnimatePresence mode="wait">
              
              {/* STEP 1: SHIPPING */}
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h2 className="text-2xl font-bold text-on-surface mb-6">Shipping Address</h2>
                  
                  {addresses.length > 0 && (
                    <div className="mb-8">
                      <h3 className="text-sm font-medium text-on-surface-variant mb-3">Saved Addresses</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {addresses.map(addr => (
                          <div 
                            key={addr._id}
                            onClick={() => handleAddressSelect(addr)}
                            className={`p-4 rounded-xl border cursor-pointer transition-all ${
                              selectedAddressId === addr._id 
                                ? 'border-primary-500 bg-primary-500/10' 
                                : 'border-2 border-black hover:border-on-surface-variant bg-white/50'
                            }`}
                          >
                            <p className="font-semibold text-on-surface">{addr.fullName}</p>
                            <p className="text-sm text-on-surface-variant mt-1 truncate">{addr.addressLine1}</p>
                            <p className="text-sm text-on-surface-variant">{addr.city}, {addr.pincode}</p>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-sm text-on-surface-variant">Or enter a new address below:</span>
                        <button 
                          type="button" 
                          onClick={() => { setSelectedAddressId(null); reset(); setValue('country', 'India'); }}
                          className="text-primary-400 text-sm hover:underline"
                        >
                          Clear Form
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-on-surface-variant mb-1">Full Name</label>
                      <input 
                        {...register('fullName', { required: 'Name is required' })}
                        className="input-field w-full bg-white/50"
                        placeholder="John Doe"
                      />
                      {errors.fullName && <p className="text-danger-500 text-xs mt-1">{errors.fullName.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-on-surface-variant mb-1">Phone Number</label>
                      <input 
                        {...register('phone', { required: 'Phone is required' })}
                        className="input-field w-full bg-white/50"
                        placeholder="9876543210"
                      />
                      {errors.phone && <p className="text-danger-500 text-xs mt-1">{errors.phone.message}</p>}
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-on-surface-variant mb-1">Address Line 1</label>
                      <input 
                        {...register('addressLine1', { required: 'Address is required' })}
                        className="input-field w-full bg-white/50"
                        placeholder="House No, Building, Street"
                      />
                      {errors.addressLine1 && <p className="text-danger-500 text-xs mt-1">{errors.addressLine1.message}</p>}
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-on-surface-variant mb-1">Address Line 2 (Optional)</label>
                      <input 
                        {...register('addressLine2')}
                        className="input-field w-full bg-white/50"
                        placeholder="Locality, Area"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-on-surface-variant mb-1">City</label>
                      <input 
                        {...register('city', { required: 'City is required' })}
                        className="input-field w-full bg-white/50"
                        placeholder="City"
                      />
                      {errors.city && <p className="text-danger-500 text-xs mt-1">{errors.city.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-on-surface-variant mb-1">State</label>
                      <input 
                        {...register('state', { required: 'State is required' })}
                        className="input-field w-full bg-white/50"
                        placeholder="State"
                      />
                      {errors.state && <p className="text-danger-500 text-xs mt-1">{errors.state.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-on-surface-variant mb-1">Pincode</label>
                      <input 
                        {...register('pincode', { required: 'Pincode is required' })}
                        className="input-field w-full bg-white/50"
                        placeholder="123456"
                      />
                      {errors.pincode && <p className="text-danger-500 text-xs mt-1">{errors.pincode.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-on-surface-variant mb-1">Country</label>
                      <input 
                        {...register('country')}
                        defaultValue="India"
                        className="input-field w-full bg-white/50"
                        readOnly
                      />
                    </div>
                  </div>

                  <div className="pt-6 flex justify-end">
                    <button type="submit" className="btn-primary px-8 py-3 rounded-xl">
                      Continue to Payment
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 2: PAYMENT */}
              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h2 className="text-2xl font-bold text-on-surface mb-6">Payment Method</h2>
                  
                  <div className="space-y-4">
                    {['Card', 'UPI', 'COD'].map((method) => (
                      <label 
                        key={method}
                        className={`flex items-center p-5 rounded-xl border cursor-pointer transition-all ${
                          paymentMethod === method 
                            ? 'border-primary-500 bg-primary-500/10' 
                            : 'border-2 border-black bg-white/50 hover:border-on-surface-variant'
                        }`}
                      >
                        <input 
                          type="radio" 
                          name="paymentMethod" 
                          value={method}
                          checked={paymentMethod === method}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="w-5 h-5 text-primary-500 bg-white border-2 border-black focus:ring-primary-500 focus:ring-offset-background"
                        />
                        <span className="ml-4 text-lg font-medium text-on-surface">
                          {method === 'Card' ? 'Credit / Debit Card' : method === 'UPI' ? 'UPI Payment' : 'Cash on Delivery'}
                        </span>
                      </label>
                    ))}
                  </div>

                  <div className="pt-8 flex justify-between">
                    <button 
                      type="button" 
                      onClick={() => setCurrentStep(1)}
                      className="btn-secondary px-8 py-3 rounded-xl"
                    >
                      Back
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setCurrentStep(3)}
                      className="btn-primary px-8 py-3 rounded-xl"
                    >
                      Review Order
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: REVIEW */}
              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <h2 className="text-2xl font-bold text-on-surface mb-6">Review Your Order</h2>
                  
                  <div className="bg-white/50 rounded-2xl p-6 border border-2 border-black">
                    <h3 className="text-lg font-semibold text-on-surface mb-4">Order Items</h3>
                    <div className="space-y-4">
                      {items.map(item => (
                        <div key={item.product} className="flex justify-between items-center text-sm">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded bg-white overflow-hidden">
                              <img src={item.image.startsWith('http') ? item.image : `http://localhost:3001${item.image}`} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            <div>
                              <p className="text-on-surface font-medium">{item.name}</p>
                              <p className="text-on-surface-variant">Qty: {item.quantity}</p>
                            </div>
                          </div>
                          <p className="text-primary-400 font-medium">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white/50 rounded-2xl p-6 border border-2 border-black">
                      <h3 className="text-lg font-semibold text-on-surface mb-3">Shipping Details</h3>
                      <div className="text-on-surface-variant text-sm space-y-1">
                        {/* We use getValues() to display the form data we collected */}
                        <p className="text-on-surface font-medium">{useForm().getValues('fullName') || 'Checkout User'}</p>
                        <p>Payment: {paymentMethod === 'Card' ? 'Credit/Debit Card' : paymentMethod === 'UPI' ? 'UPI' : 'Cash on Delivery'}</p>
                      </div>
                    </div>

                    <div className="bg-white/50 rounded-2xl p-6 border border-2 border-black">
                      <h3 className="text-lg font-semibold text-on-surface mb-3">Order Summary</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between text-on-surface-variant">
                          <span>Items Total</span>
                          <span>₹{subtotal.toLocaleString('en-IN')}</span>
                        </div>
                        {discount > 0 && (
                          <div className="flex justify-between text-success-400">
                            <span>Discount</span>
                            <span>-₹{discount.toLocaleString('en-IN')}</span>
                          </div>
                        )}
                        <div className="flex justify-between text-on-surface-variant">
                          <span>Shipping</span>
                          <span>{shipping === 0 ? 'Free' : `₹${shipping.toLocaleString('en-IN')}`}</span>
                        </div>
                        <div className="pt-3 border-t border-2 border-black flex justify-between items-center">
                          <span className="text-base font-bold text-on-surface">Total Amount</span>
                          <span className="text-xl font-bold text-primary-400">₹{finalTotal.toLocaleString('en-IN')}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-between">
                    <button 
                      type="button" 
                      onClick={() => setCurrentStep(2)}
                      className="btn-secondary px-8 py-3 rounded-xl"
                      disabled={loading}
                    >
                      Back
                    </button>
                    <button 
                      type="submit" 
                      className="btn-primary px-10 py-3 rounded-xl shadow-lg shadow-primary-500/20"
                      disabled={loading}
                    >
                      {loading ? 'Processing...' : paymentMethod === 'COD' ? 'Place Order' : 'Proceed to Payment'}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
