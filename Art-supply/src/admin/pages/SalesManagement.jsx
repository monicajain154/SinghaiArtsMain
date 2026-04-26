import { useState, useEffect } from 'react';

const defaultForm = {
  customer: '',
  amount: '',
  status: 'completed',
  notes: '',
  date: new Date().toISOString().slice(0, 10),
};

const SalesManagement = () => {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState(defaultForm);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadSales();
  }, []);

  const loadSales = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/sales');
      if (!response.ok) {
        throw new Error('Failed to fetch sales');
      }
      const data = await response.json();
      setSales(data);
    } catch (error) {
      const saved = localStorage.getItem('sales');
      setSales(saved ? JSON.parse(saved) : []);
    } finally {
      setLoading(false);
    }
  };

  const saveSale = async (event) => {
    event.preventDefault();
    const sale = {
      id: Date.now(),
      customer: formData.customer,
      amount: parseFloat(formData.amount) || 0,
      status: formData.status,
      notes: formData.notes,
      date: new Date(formData.date).toISOString(),
    };

    try {
      const response = await fetch('/api/sales', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sale),
      });
      if (!response.ok) {
        throw new Error('Failed to save sale');
      }
      await response.json();
      setFormData(defaultForm);
      setShowForm(false);
      loadSales();
    } catch (error) {
      const saved = JSON.parse(localStorage.getItem('sales') || '[]');
      localStorage.setItem('sales', JSON.stringify([...saved, sale]));
      setFormData(defaultForm);
      setShowForm(false);
      loadSales();
    }
  };

  const updateSaleStatus = async (id, status) => {
    const updatedSales = sales.map((sale) =>
      sale.id === id ? { ...sale, status } : sale
    );
    setSales(updatedSales);

    try {
      await fetch(`/api/sales/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedSales.find((sale) => sale.id === id)),
      });
    } catch (error) {
      localStorage.setItem('sales', JSON.stringify(updatedSales));
    }
  };

  const filteredSales = sales.filter((sale) => {
    const matchesStatus = statusFilter === 'all' || sale.status === statusFilter;
    const normalizedSearch = searchQuery.trim().toLowerCase();
    const matchesSearch =
      normalizedSearch === '' ||
      String(sale.id).includes(normalizedSearch) ||
      sale.customer.toLowerCase().includes(normalizedSearch);

    return matchesStatus && matchesSearch;
  });

  const deleteSale = async (id) => {
    if (!window.confirm('Delete this sale record?')) return;
    const updatedSales = sales.filter((sale) => sale.id !== id);
    setSales(updatedSales);

    try {
      await fetch(`/api/sales/${id}`, { method: 'DELETE' });
    } catch (error) {
      localStorage.setItem('sales', JSON.stringify(updatedSales));
    }
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Sales Management</h1>
          <p className="text-gray-600 mt-2">Track all sales records, view revenue, and update statuses.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setShowForm((current) => !current)}
            className="bg-primary-purple hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-semibold transition"
          >
            {showForm ? 'Hide Form' : 'Add Sale'}
          </button>
          <button
            onClick={loadSales}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold transition"
            disabled={loading}
          >
            {loading ? 'Loading...' : 'Refresh'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-pink"
          >
            <option value="all">All</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Search sales</label>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by sale ID or customer"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-pink"
          />
        </div>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">New Sale</h2>
          <form onSubmit={saveSale} className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-semibold text-gray-700">Customer Name</span>
              <input
                type="text"
                value={formData.customer}
                onChange={(e) => setFormData({ ...formData, customer: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-pink"
                required
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-gray-700">Amount</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-pink"
                required
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-gray-700">Status</span>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-pink"
              >
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
              </select>
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-gray-700">Sale Date</span>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-pink"
                required
              />
            </label>
            <label className="space-y-2 md:col-span-2">
              <span className="text-sm font-semibold text-gray-700">Notes</span>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-pink"
                rows="3"
              />
            </label>
            <div className="md:col-span-2 flex justify-end">
              <button
                type="submit"
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                Save Sale
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <p className="text-gray-600 text-lg">Loading sales...</p>
        </div>
      ) : filteredSales.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <p className="text-gray-600 text-lg">No sales match your filter criteria.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredSales.map((sale) => (
            <div key={sale.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex flex-col md:flex-row justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-800">Sale #{sale.id}</h3>
                  <p className="text-sm text-gray-600">{sale.customer}</p>
                  <p className="text-sm text-gray-500">{new Date(sale.date).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-gray-800">₹{sale.amount.toFixed(2)}</p>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    sale.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {sale.status}
                  </span>
                </div>
              </div>
              {sale.notes && <p className="text-gray-600 mb-4">{sale.notes}</p>}
              <div className="flex flex-wrap gap-2">
                <select
                  value={sale.status}
                  onChange={(e) => updateSaleStatus(sale.id, e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-pink"
                >
                  <option value="completed">Completed</option>
                  <option value="pending">Pending</option>
                </select>
                <button
                  onClick={() => deleteSale(sale.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SalesManagement;
