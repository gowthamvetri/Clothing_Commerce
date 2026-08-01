import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/layouts/MainLayout';
import AuthLayout from './components/layouts/AuthLayout';
import AdminLayout from './components/layouts/AdminLayout';
import ProtectedRoute from './components/common/ProtectedRoute';
import AdminRoute from './components/common/AdminRoute';
import LoadingSpinner from './components/common/LoadingSpinner';

// Customer Pages
const HomePage = lazy(() => import('./pages/customer/HomePage'));
const ShopPage = lazy(() => import('./pages/customer/ShopPage'));
const ProductDetailPage = lazy(() => import('./pages/customer/ProductDetailPage'));
const CategoriesPage = lazy(() => import('./pages/customer/CategoriesPage'));
const SearchResultsPage = lazy(() => import('./pages/customer/SearchResultsPage'));
const DesignerPage = lazy(() => import('./pages/customer/DesignerPage'));
const WishlistPage = lazy(() => import('./pages/customer/WishlistPage'));
const CartPage = lazy(() => import('./pages/customer/CartPage'));
const CheckoutPage = lazy(() => import('./pages/customer/CheckoutPage'));
const PaymentPage = lazy(() => import('./pages/customer/PaymentPage'));
const OrderConfirmationPage = lazy(() => import('./pages/customer/OrderConfirmationPage'));
const LoginPage = lazy(() => import('./pages/customer/LoginPage'));
const RegisterPage = lazy(() => import('./pages/customer/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('./pages/customer/ForgotPasswordPage'));
const ProfilePage = lazy(() => import('./pages/customer/ProfilePage'));
const AddressBookPage = lazy(() => import('./pages/customer/AddressBookPage'));
const OrderHistoryPage = lazy(() => import('./pages/customer/OrderHistoryPage'));
const OrderTrackingPage = lazy(() => import('./pages/customer/OrderTrackingPage'));
const ReviewsPage = lazy(() => import('./pages/customer/ReviewsPage'));
const NotificationsPage = lazy(() => import('./pages/customer/NotificationsPage'));
const AboutPage = lazy(() => import('./pages/customer/AboutPage'));
const ContactPage = lazy(() => import('./pages/customer/ContactPage'));
const FAQPage = lazy(() => import('./pages/customer/FAQPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/customer/PrivacyPolicyPage'));
const TermsPage = lazy(() => import('./pages/customer/TermsPage'));
const ReturnPolicyPage = lazy(() => import('./pages/customer/ReturnPolicyPage'));
const ShippingPolicyPage = lazy(() => import('./pages/customer/ShippingPolicyPage'));
const NotFoundPage = lazy(() => import('./pages/customer/NotFoundPage'));

// Admin Pages
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage'));
const DashboardPage = lazy(() => import('./pages/admin/DashboardPage'));
const ProductManagementPage = lazy(() => import('./pages/admin/ProductManagementPage'));
const CategoryManagementPage = lazy(() => import('./pages/admin/CategoryManagementPage'));
const OrderManagementPage = lazy(() => import('./pages/admin/OrderManagementPage'));
const CustomerManagementPage = lazy(() => import('./pages/admin/CustomerManagementPage'));
const InventoryManagementPage = lazy(() => import('./pages/admin/InventoryManagementPage'));
const CouponManagementPage = lazy(() => import('./pages/admin/CouponManagementPage'));
const BannerManagementPage = lazy(() => import('./pages/admin/BannerManagementPage'));
const ReviewManagementPage = lazy(() => import('./pages/admin/ReviewManagementPage'));
const SalesReportsPage = lazy(() => import('./pages/admin/SalesReportsPage'));
const UserRoleManagementPage = lazy(() => import('./pages/admin/UserRoleManagementPage'));
const SettingsPage = lazy(() => import('./pages/admin/SettingsPage'));
const AdminProfilePage = lazy(() => import('./pages/admin/AdminProfilePage'));

const SuspenseWrapper = ({ children }) => (
  <Suspense fallback={
    <div className="min-h-screen flex items-center justify-center bg-dark-950">
      <LoadingSpinner size="lg" text="Loading..." />
    </div>
  }>
    {children}
  </Suspense>
);

export default function App() {
  return (
    <SuspenseWrapper>
      <Routes>
        {/* Auth Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
          <Route index element={<DashboardPage />} />
          <Route path="products" element={<ProductManagementPage />} />
          <Route path="categories" element={<CategoryManagementPage />} />
          <Route path="orders" element={<OrderManagementPage />} />
          <Route path="customers" element={<CustomerManagementPage />} />
          <Route path="inventory" element={<InventoryManagementPage />} />
          <Route path="coupons" element={<CouponManagementPage />} />
          <Route path="banners" element={<BannerManagementPage />} />
          <Route path="reviews" element={<ReviewManagementPage />} />
          <Route path="reports" element={<SalesReportsPage />} />
          <Route path="users" element={<UserRoleManagementPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="profile" element={<AdminProfilePage />} />
        </Route>

        {/* Customer Routes */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/search" element={<SearchResultsPage />} />
          <Route path="/designer" element={<DesignerPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/return-policy" element={<ReturnPolicyPage />} />
          <Route path="/shipping-policy" element={<ShippingPolicyPage />} />

          {/* Protected Customer Routes */}
          <Route path="/wishlist" element={<ProtectedRoute><WishlistPage /></ProtectedRoute>} />
          <Route path="/checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
          <Route path="/payment" element={<ProtectedRoute><PaymentPage /></ProtectedRoute>} />
          <Route path="/order-confirmation/:id" element={<ProtectedRoute><OrderConfirmationPage /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
          <Route path="/addresses" element={<ProtectedRoute><AddressBookPage /></ProtectedRoute>} />
          <Route path="/orders" element={<ProtectedRoute><OrderHistoryPage /></ProtectedRoute>} />
          <Route path="/order-tracking/:id" element={<ProtectedRoute><OrderTrackingPage /></ProtectedRoute>} />
          <Route path="/reviews" element={<ProtectedRoute><ReviewsPage /></ProtectedRoute>} />
          <Route path="/notifications" element={<ProtectedRoute><NotificationsPage /></ProtectedRoute>} />

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </SuspenseWrapper>
  );
}