import { useState, useEffect } from 'react';

const EnquiryManagement = () => {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEnquiries();
  }, []);

  const loadEnquiries = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/enquiries');
      if (!response.ok) {
        throw new Error('Failed to fetch enquiries from backend');
      }
      const data = await response.json();
      setEnquiries(data);
    } catch (error) {
      const saved = localStorage.getItem('enquiries');
      setEnquiries(saved ? JSON.parse(saved) : []);
    } finally {
      setLoading(false);
    }
  };

  const syncLocalEnquiries = async () => {
    const localEnquiries = JSON.parse(localStorage.getItem('enquiries') || '[]');
    if (localEnquiries.length === 0) {
      alert('No local enquiries to sync.');
      return;
    }

    try {
      for (const enquiry of localEnquiries) {
        await fetch('/api/enquiries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(enquiry),
        });
      }
      localStorage.removeItem('enquiries');
      alert('Local enquiries synced to backend.');
      loadEnquiries();
    } catch (error) {
      alert('Failed to sync enquiries.');
    }
  };

  const markAsResolved = async (id) => {
    try {
      const updatedEnquiry = enquiries.find(e => e.id === id);
      if (!updatedEnquiry) return;

      const response = await fetch(`/api/enquiries/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...updatedEnquiry, resolved: true }),
      });

      if (response.ok) {
        setEnquiries(enquiries.map((e) =>
          e.id === id ? { ...e, resolved: true } : e
        ));
      } else {
        // Fallback to local update
        const updated = enquiries.map((e) =>
          e.id === id ? { ...e, resolved: true } : e
        );
        localStorage.setItem('enquiries', JSON.stringify(updated));
        setEnquiries(updated);
      }
    } catch (error) {
      // Fallback
      const updated = enquiries.map((e) =>
        e.id === id ? { ...e, resolved: true } : e
      );
      localStorage.setItem('enquiries', JSON.stringify(updated));
      setEnquiries(updated);
    }
  };

  const deleteEnquiry = async (id) => {
    if (!window.confirm('Are you sure you want to delete this enquiry?')) return;

    try {
      const response = await fetch(`/api/enquiries/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setEnquiries(enquiries.filter((e) => e.id !== id));
      } else {
        // Fallback
        const updated = enquiries.filter((e) => e.id !== id);
        localStorage.setItem('enquiries', JSON.stringify(updated));
        setEnquiries(updated);
      }
    } catch (error) {
      // Fallback
      const updated = enquiries.filter((e) => e.id !== id);
      localStorage.setItem('enquiries', JSON.stringify(updated));
      setEnquiries(updated);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Enquiry Management</h1>
        <div className="flex space-x-2">
          <button
            onClick={syncLocalEnquiries}
            className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-semibold transition"
            disabled={loading}
          >
            Sync Local Enquiries
          </button>
          <button
            onClick={loadEnquiries}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold transition"
            disabled={loading}
          >
            {loading ? 'Loading...' : 'Refresh'}
          </button>
        </div>
      </div>

      {loading ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <p className="text-gray-600 text-lg">Loading enquiries...</p>
        </div>
      ) : enquiries.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <p className="text-gray-600 text-lg">No enquiries yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {enquiries.map((enquiry) => (
            <div
              key={enquiry.id}
              className={`bg-white rounded-lg shadow-md p-6 ${
                enquiry.resolved ? 'opacity-60' : ''
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-800">{enquiry.name}</h3>
                  <p className="text-sm text-gray-600">{enquiry.phone}</p>
                  {enquiry.email && <p className="text-sm text-gray-600">{enquiry.email}</p>}
                </div>
                <div className="text-right">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      enquiry.resolved
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {enquiry.resolved ? 'Resolved' : 'Pending'}
                  </span>
                  <p className="text-sm text-gray-500 mt-2">
                    {new Date(enquiry.date).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm font-semibold text-gray-700 mb-1">Type:</p>
                <p className="text-gray-600">{enquiry.enquiryType || 'General'}</p>
              </div>

              <div className="mb-4">
                <p className="text-sm font-semibold text-gray-700 mb-1">Message:</p>
                <p className="text-gray-600">{enquiry.message}</p>
              </div>

              {!enquiry.resolved && (
                <button
                  onClick={() => markAsResolved(enquiry.id)}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold transition mr-2"
                >
                  Mark as Resolved
                </button>
              )}
              <button
                onClick={() => deleteEnquiry(enquiry.id)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold transition"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EnquiryManagement;

