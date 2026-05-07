import { useState, useEffect } from 'react';
import { getProducts } from '../../utils/data';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    pendingOrders: 0,
    totalSales: 0,
    totalPurchases: 0,
    totalEnquiries: 0,
    pendingEnquiries: 0,
  });

  useEffect(() => {
    // Load stats from API first, fallback to localStorage
    const loadStats = async () => {
      try {
        const [ordersRes, enquiriesRes, salesRes, purchasesRes, productsRes] = await Promise.all([
          fetch('/api/orders'),
          fetch('/api/enquiries'),
          fetch('/api/sales'),
          fetch('/api/purchases'),
          fetch('/api/products'),
        ]);

        let orders = [];
        let enquiries = [];
        let sales = [];
        let purchases = [];
        let products = [];

        if (ordersRes.ok) {
          orders = await ordersRes.json();
        } else {
          const saved = localStorage.getItem('orders');
          orders = saved ? JSON.parse(saved) : [];
        }

        if (enquiriesRes.ok) {
          enquiries = await enquiriesRes.json();
        } else {
          const saved = localStorage.getItem('enquiries');
          enquiries = saved ? JSON.parse(saved) : [];
        }

        if (salesRes.ok) {
          sales = await salesRes.json();
        } else {
          const saved = localStorage.getItem('sales');
          sales = saved ? JSON.parse(saved) : [];
        }

        if (purchasesRes.ok) {
          purchases = await purchasesRes.json();
        } else {
          const saved = localStorage.getItem('purchases');
          purchases = saved ? JSON.parse(saved) : [];
        }

        if (productsRes.ok) {
          products = await productsRes.json();
        } else {
          products = getProducts();
        }

        setStats({
          totalProducts: products.length,
          totalOrders: orders.length,
          pendingOrders: orders.filter((o) => o.status === 'pending').length,
          totalSales: sales.length,
          totalPurchases: purchases.length,
          totalEnquiries: enquiries.length,
          pendingEnquiries: enquiries.filter((e) => !e.resolved).length,
        });
      } catch (error) {
        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        const enquiries = JSON.parse(localStorage.getItem('enquiries') || '[]');
        
        setStats({
          totalProducts: getProducts().length,
          totalOrders: orders.length,
          pendingOrders: orders.filter((o) => o.status === 'pending').length,
          totalEnquiries: enquiries.length,
          pendingEnquiries: enquiries.filter((e) => !e.resolved).length,
        });
      }
    };

    loadStats();
  }, []);

  const statCards = [
    {
      title: 'Total Products',
      value: stats.totalProducts,
      icon: '🛍️',
      color: 'bg-blue-500',
    },
    {
      title: 'Total Orders',
      value: stats.totalOrders,
      icon: '📦',
      color: 'bg-green-500',
    },
    {
        title: 'Total Sales',
        value: stats.totalSales,
        icon: '💰',
        color: 'bg-indigo-500',
    },
    {
        title: 'Total Purchases',
        value: stats.totalPurchases,
        icon: '🧾',
        color: 'bg-teal-500',
    },
  ];

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
              </div>
              <div className={`${stat.color} w-16 h-16 rounded-full flex items-center justify-center text-3xl`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button
            onClick={() => window.location.href = '/admin/products'}
            className="bg-primary-pink hover:bg-pink-600 text-white px-6 py-3 rounded-lg font-semibold transition text-center"
          >
            Add New Product
          </button>
          <a
            href="/admin/orders"
            className="bg-primary-purple hover:bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold transition text-center"
          >
            View Orders
          </a>
          <a
            href="/admin/enquiries"
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition text-center"
          >
            View Enquiries
          </a>
          <a
            href="/admin/sales"
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold transition text-center"
          >
            Manage Sales
          </a>
          <a
            href="/admin/purchases"
            className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-3 rounded-lg font-semibold transition text-center"
          >
            Manage Purchases
          </a>
          <a
            href="/admin/suppliers"
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition text-center"
          >
            Manage Suppliers
          </a>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

