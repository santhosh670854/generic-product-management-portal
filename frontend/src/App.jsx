import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetail from './pages/ProductDetail';
import Favorites from './pages/Favorites';
import Cart from './pages/Cart';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import Storefront from './pages/Storefront';
import WelcomePage from './pages/WelcomePage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import ProductsAdminPage from './pages/admin/ProductsAdminPage';
import ProductEditPage from './pages/admin/ProductEditPage';
import CategoriesAdminPage from './pages/admin/CategoriesAdminPage';
import CategoryEditPage from './pages/admin/CategoryEditPage';
import SettingsPage from './pages/admin/SettingsPage';
import { AuthProvider } from './context/AuthContext';
import RequireAuth from './components/RequireAuth';

function App() {
  return (
    <AuthProvider>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Storefront />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/shop" element={<Storefront />} />
          <Route path="/login" element={<WelcomePage />} />
          <Route path="/welcome" element={<WelcomePage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/profile" element={<RequireAuth redirectTo="/login"><ProfilePage /></RequireAuth>} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<RequireAuth><AdminDashboard /></RequireAuth>} />
          <Route path="/admin/products" element={<RequireAuth><ProductsAdminPage /></RequireAuth>} />
          <Route path="/admin/products/:id/edit" element={<RequireAuth><ProductEditPage /></RequireAuth>} />
          <Route path="/admin/products/:id" element={<RequireAuth><ProductEditPage /></RequireAuth>} />
          <Route path="/admin/products/new" element={<RequireAuth><ProductEditPage /></RequireAuth>} />
          <Route path="/admin/categories" element={<RequireAuth><CategoriesAdminPage /></RequireAuth>} />
          <Route path="/admin/categories/new" element={<RequireAuth><CategoryEditPage /></RequireAuth>} />
          <Route path="/admin/categories/:id" element={<RequireAuth><CategoryEditPage /></RequireAuth>} />
          <Route path="/admin/categories/:id/edit" element={<RequireAuth><CategoryEditPage /></RequireAuth>} />
          <Route path="/admin/settings" element={<RequireAuth><SettingsPage /></RequireAuth>} />
        </Routes>
      </MainLayout>
    </AuthProvider>
  );
}

export default App;
