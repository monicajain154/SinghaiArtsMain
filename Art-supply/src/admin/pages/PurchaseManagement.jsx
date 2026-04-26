import { useState, useEffect } from 'react';

const defaultForm = {
  supplier: '',
  amount: '',
  status: 'ordered',
  notes: '',
  date: new Date().toISOString().slice(0, 10),
};

const PurchaseManagement = () => {
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState(defaultForm);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadPurchases();
  }, []);

  const loadPurchases = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/purchases');
      if (!response.ok) {
        throw new Error('Failed to fetch purchases');
      }
      const data = await response.json();
      setPurchases(data);
    } catch (error) {
      const saved = localStorage.getItem('purchases');
      setPurchases(saved ? JSON.parse(saved) : []);
    } finally {
      setLoading(false);
    }
  };

  const savePurchase = async (event) => {
    event.preventDefault();
    const purchase = {
      id: Date.now(),
      supplier: formData.supplier,
      amount: parseFloat(formData.amount) || 0,
      status: formData.status,
      notes: formData.notes,
      date: new Date(formData.date).toISOString(),
    };

    try {
      const response = await fetch('/api/purchases', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(purchase),
      });
      if (!response.ok) {
        throw new Error('Failed to save purchase');
      }
      await response.json();
      setFormData(defaultForm);
      setShowForm(false);
      loadPurchases();
    } catch (error) {
      const saved = JSON.parse(localStorage.getItem('purchases') || '[]');
      localStorage.setItem('purchases', JSON.stringify([...saved, purchase]));
      setFormData(defaultForm);
      setShowForm(false);
      loadPurchases();
    }
  };

  const updatePurchaseStatus = async (id, status) => {
    const updatedPurchases = purchases.map((purchase) =>
      purchase.id === id ? { ...purchase, status } : purchase
    );
    setPurchases(updatedPurchases);

    try {
      await fetch(`/api/purchases/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedPurchases.find((purchase) => purchase.id === id)),
      });
    } catch (error) {
      localStorage.setItem('purchases', JSON.stringify(updatedPurchases));
    }
  };

  const filteredPurchases = purchases.filter((purchase) => {
    const matchesStatus = statusFilter === 'all' || purchase.status === statusFilter;
    const normalizedSearch = searchQuery.trim().toLowerCase();
    const matchesSearch =
      normalizedSearch === '' ||
      String(purchase.id).includes(normalizedSearch) ||
      purchase.supplier.toLowerCase().includes(normalizedSearch);

    return matchesStatus && matchesSearch;
  });

  const deletePurchase = async (id) => {
    if (!window.confirm('Delete this purchase record?')) return;
    const updatedPurchases = purchases.filter((purchase) => purchase.id !== id);
    setPurchases(updatedPurchases);

    try {
      await fetch(`/api/purchases/${id}`, { method: 'DELETE' });
    } catch (error) {
      localStorage.setItem('purchases', JSON.stringify(updatedPurchases));
    }
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Purchase Management</h1>
          <p className="text-gray-600 mt-2">Manage purchase orders, supplier payments, and inventory inflows.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setShowForm((current) => !current)}
            className="bg-primary-pink hover:bg-pink-600 text-white px-4 py-2 rounded-lg font-semibold transition"
          >
            {showForm ? 'Hide Form' : 'Add Purchase'}
          </button>
          <button
            onClick={loadPurchases}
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
            <option value="ordered">Ordered</option>
            <option value="received">Received</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Search purchases</label>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by purchase ID or supplier"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-pink"
          />
        </div>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">New Purchase</h2>
          <form onSubmit={savePurchase} className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-semibold text-gray-700">Supplier Name</span>
              <input
                type="text"
                value={formData.supplier}
                onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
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
                <option value="ordered">Ordered</option>
                <option value="received">Received</option>
              </select>
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-gray-700">Purchase Date</span>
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
                Save Purchase
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <p className="text-gray-600 text-lg">Loading purchases...</p>
        </div>
      ) : filteredPurchases.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <p className="text-gray-600 text-lg">No purchases match your filter criteria.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredPurchases.map((purchase) => (
            <div key={purchase.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex flex-col md:flex-row justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-800">Purchase #{purchase.id}</h3>
                  <p className="text-sm text-gray-600">{purchase.supplier}</p>
                  <p className="text-sm text-gray-500">{new Date(purchase.date).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-gray-800">₹{purchase.amount.toFixed(2)}</p>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    purchase.status === 'received' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {purchase.status}
                  </span>
                </div>
              </div>
              {purchase.notes && <p className="text-gray-600 mb-4">{purchase.notes}</p>}
              <div className="flex flex-wrap gap-2">
                <select
                  value={purchase.status}
                  onChange={(e) => updatePurchaseStatus(purchase.id, e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-pink"
                >
                  <option value="ordered">Ordered</option>
                  <option value="received">Received</option>
                </select>
                <button
                  onClick={() => deletePurchase(purchase.id)}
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

export default PurchaseManagement;
