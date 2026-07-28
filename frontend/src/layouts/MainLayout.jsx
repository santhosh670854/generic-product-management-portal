import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import Sidebar from '../components/Sidebar';
import TopBar from '../components/TopBar';
import '../styles/storefront.css';
import { useLocation } from 'react-router-dom';

function MainLayout({ children }) {
  const location = useLocation();
  const authRoutes = ['/admin/login', '/welcome', '/login', '/register'];
  const isAuthPage = authRoutes.includes(location.pathname);

  return (
    <div className="min-h-screen text-slate-800">
      {isAuthPage ? (
        <main className="min-h-screen">{children}</main>
      ) : (
        <div className="flex min-h-screen">
          <Sidebar />
          <div className="flex-1">
            <TopBar />
            <main className="w-full px-4 py-6 lg:px-6 lg:py-8">{children}</main>
            <Footer />
          </div>
        </div>
      )}
      <WhatsAppButton />
    </div>
  );
}

export default MainLayout;
