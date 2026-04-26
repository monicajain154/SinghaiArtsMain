import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AdminProvider } from './admin/context/AdminContext';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';

// Pages
import Home from './pages/Home';
import Shop from './pages/Shop';
import Category from './pages/Category';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import ThankYou from './pages/ThankYou';
import Enquiry from './pages/Enquiry';
import About from './pages/About';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery';
import Workshops from './pages/Workshops';
import WorkshopDetail from './pages/WorkshopDetail';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import Offers from './pages/Offers';
import StoreLocator from './pages/StoreLocator';
import FAQ from './pages/FAQ';
import Policies from './pages/Policies';

// Admin Pages
import AdminLogin from './admin/pages/AdminLogin';
import AdminDashboard from './admin/pages/AdminDashboard';
import ProductManagement from './admin/pages/ProductManagement';
import OrderManagement from './admin/pages/OrderManagement';
import EnquiryManagement from './admin/pages/EnquiryManagement';
import CategoryManagement from './admin/pages/CategoryManagement';
import BlogManagement from './admin/pages/BlogManagement';
import WorkshopManagement from './admin/pages/WorkshopManagement';
import SupplierManagement from './admin/pages/SupplierManagement';
import SalesManagement from './admin/pages/SalesManagement';
import PurchaseManagement from './admin/pages/PurchaseManagement';
import ProtectedRoute from './admin/components/ProtectedRoute';

function App() {
  return (
    <AdminProvider>
      <CartProvider>
        <Router>
          <ScrollToTop />
          <Routes>
            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/products"
              element={
                <ProtectedRoute>
                  <ProductManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/orders"
              element={
                <ProtectedRoute>
                  <OrderManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/sales"
              element={
                <ProtectedRoute>
                  <SalesManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/purchases"
              element={
                <ProtectedRoute>
                  <PurchaseManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/enquiries"
              element={
                <ProtectedRoute>
                  <EnquiryManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/categories"
              element={
                <ProtectedRoute>
                  <CategoryManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/blog"
              element={
                <ProtectedRoute>
                  <BlogManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/workshops"
              element={
                <ProtectedRoute>
                  <WorkshopManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/suppliers"
              element={
                <ProtectedRoute>
                  <SupplierManagement />
                </ProtectedRoute>
              }
            />

            {/* Public Routes */}
            <Route path="/" element={<Layout><Home /></Layout>} />
            <Route path="/shop" element={<Layout><Shop /></Layout>} />
            <Route path="/category/:slug" element={<Layout><Category /></Layout>} />
            <Route path="/product/:id" element={<Layout><ProductDetail /></Layout>} />
            <Route path="/cart" element={<Layout><Cart /></Layout>} />
            <Route path="/checkout" element={<Layout><Checkout /></Layout>} />
            <Route path="/thank-you" element={<Layout><ThankYou /></Layout>} />
            <Route path="/enquiry" element={<Layout><Enquiry /></Layout>} />
            <Route path="/about" element={<Layout><About /></Layout>} />
            <Route path="/contact" element={<Layout><Contact /></Layout>} />
            <Route path="/gallery" element={<Layout><Gallery /></Layout>} />
            <Route path="/workshops" element={<Layout><Workshops /></Layout>} />
            <Route path="/workshop/:id" element={<Layout><WorkshopDetail /></Layout>} />
            <Route path="/blog" element={<Layout><Blog /></Layout>} />
            <Route path="/blog/:id" element={<Layout><BlogDetail /></Layout>} />
            <Route path="/offers" element={<Layout><Offers /></Layout>} />
            <Route path="/store-locator" element={<Layout><StoreLocator /></Layout>} />
            <Route path="/faq" element={<Layout><FAQ /></Layout>} />
            <Route path="/policies" element={<Layout><Policies /></Layout>} />
          </Routes>
        </Router>
      </CartProvider>
    </AdminProvider>
  );
}

export default App;
