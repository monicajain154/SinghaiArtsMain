import { useState, useEffect } from 'react';

const WorkshopManagement = () => {
  const [workshops, setWorkshops] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingWorkshop, setEditingWorkshop] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '',
    duration: '',
    instructor: '',
    price: '',
    category: 'Painting',
    description: '',
    image: '',
    maxParticipants: '',
    materialsIncluded: false,
  });

  useEffect(() => {
    loadWorkshops();
  }, []);

  const loadWorkshops = () => {
    const saved = localStorage.getItem('workshops');
    setWorkshops(saved ? JSON.parse(saved) : []);
  };

  const saveWorkshops = (newWorkshops) => {
    localStorage.setItem('workshops', JSON.stringify(newWorkshops));
    setWorkshops(newWorkshops);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const workshopData = {
      ...formData,
      id: editingWorkshop?.id || Date.now(),
      price: parseFloat(formData.price),
      maxParticipants: parseInt(formData.maxParticipants),
      isUpcoming: true,
    };

    let newWorkshops;
    if (editingWorkshop) {
      newWorkshops = workshops.map((w) =>
        w.id === editingWorkshop.id ? workshopData : w
      );
    } else {
      newWorkshops = [...workshops, workshopData];
    }

    saveWorkshops(newWorkshops);
    resetForm();
  };

  const handleEdit = (workshop) => {
    setEditingWorkshop(workshop);
    setFormData({
      title: workshop.title,
      date: workshop.date,
      time: workshop.time,
      duration: workshop.duration,
      instructor: workshop.instructor,
      price: workshop.price.toString(),
      category: workshop.category,
      description: workshop.description,
      image: workshop.image,
      maxParticipants: workshop.maxParticipants.toString(),
      materialsIncluded: workshop.materialsIncluded || false,
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this workshop?')) {
      const newWorkshops = workshops.filter((w) => w.id !== id);
      saveWorkshops(newWorkshops);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      date: '',
      time: '',
      duration: '',
      instructor: '',
      price: '',
      category: 'Painting',
      description: '',
      image: '',
      maxParticipants: '',
      materialsIncluded: false,
    });
    setEditingWorkshop(null);
    setShowForm(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Workshop Management</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-primary-pink hover:bg-pink-600 text-white px-6 py-3 rounded-lg font-semibold transition"
        >
          + Add New Workshop
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4">
              {editingWorkshop ? 'Edit Workshop' : 'Add New Workshop'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-pink"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-pink"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Time *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    placeholder="10:00 AM - 2:00 PM"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-pink"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Duration *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    placeholder="4 hours"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-pink"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Price (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-pink"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Max Participants *
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.maxParticipants}
                    onChange={(e) => setFormData({ ...formData, maxParticipants: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-pink"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Instructor *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.instructor}
                    onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-pink"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category *
                  </label>
                  <select
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-pink"
                  >
                    <option value="Painting">Painting</option>
                    <option value="Drawing">Drawing</option>
                    <option value="Kids">Kids</option>
                    <option value="Craft">Craft</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Image URL
                </label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-pink"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description *
                </label>
                <textarea
                  rows="4"
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-pink"
                />
              </div>
              <div>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.materialsIncluded}
                    onChange={(e) =>
                      setFormData({ ...formData, materialsIncluded: e.target.checked })
                    }
                    className="mr-2"
                  />
                  Materials Included
                </label>
              </div>
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="flex-1 bg-primary-pink hover:bg-pink-600 text-white py-2 px-4 rounded-lg font-semibold transition"
                >
                  {editingWorkshop ? 'Update Workshop' : 'Add Workshop'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg font-semibold hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {workshops.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-600">No workshops yet</p>
          </div>
        ) : (
          workshops.map((workshop) => (
            <div key={workshop.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-bold text-gray-800">{workshop.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{workshop.description}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                    <span>{workshop.date}</span>
                    <span>•</span>
                    <span>{workshop.time}</span>
                    <span>•</span>
                    <span>₹{workshop.price}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(workshop)}
                    className="text-primary-pink hover:text-primary-purple"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(workshop.id)}
                    className="text-red-600 hover:text-red-900"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default WorkshopManagement;

