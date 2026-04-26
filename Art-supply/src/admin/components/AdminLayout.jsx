import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';

const AdminLayout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAdmin();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const menuItems = [
    { path: '/admin', label: 'Dashboard', icon: '📊' },
    { path: '/admin/products', label: 'Products', icon: '🛍️' },
    { path: '/admin/orders', label: 'Orders', icon: '📦' },
    { path: '/admin/sales', label: 'Sales', icon: '💰' },
    { path: '/admin/purchases', label: 'Purchases', icon: '🧾' },
    { path: '/admin/enquiries', label: 'Enquiries', icon: '📧' },
    { path: '/admin/categories', label: 'Categories', icon: '📁' },
    { path: '/admin/suppliers', label: 'Suppliers', icon: '🏭' },
    { path: '/admin/blog', label: 'Blog Posts', icon: '📝' },
    { path: '/admin/workshops', label: 'Workshops', icon: '🎨' },
    { path: '/admin/offers', label: 'Offers', icon: '🎁' },
    { path: '/admin/banners', label: 'Banners', icon: '🖼️' },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Admin Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-pink to-primary-purple bg-clip-text text-transparent">
                Singhai Arts Admin
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                to="/"
                target="_blank"
                className="text-gray-600 hover:text-primary-pink transition"
              >
                View Site
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-md min-h-screen">
          <nav className="p-4">
            <ul className="space-y-2">
              {menuItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                      location.pathname === item.path
                        ? 'bg-primary-pink text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <span className="text-xl">{item.icon}</span>
                    <span className="font-medium">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;

