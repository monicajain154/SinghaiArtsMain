import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';

const WorkshopDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  // Sample workshop data - In production, this would come from an API
  const workshop = {
    id: parseInt(id),
    title: 'Acrylic Painting Workshop',
    date: '2024-12-15',
    time: '10:00 AM - 2:00 PM',
    duration: '4 hours',
    instructor: 'Expert Artist',
    price: 1500,
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=1200&h=600&fit=crop&q=80',
    category: 'Painting',
    description:
      'Join us for an immersive acrylic painting workshop where you will learn fundamental techniques, color mixing, and composition. Perfect for beginners and intermediate artists.',
    whatYouWillLearn: [
      'Basic acrylic painting techniques',
      'Color theory and mixing',
      'Brush handling and strokes',
      'Composition and design principles',
      'Creating texture and effects',
    ],
    materialsIncluded: true,
    maxParticipants: 15,
    currentParticipants: 8,
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In production, this would send registration to backend
    alert('Registration submitted! We will contact you soon.');
    setFormData({ name: '', phone: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate('/workshops')}
          className="text-primary-pink hover:text-primary-purple mb-6 flex items-center"
        >
          ← Back to Workshops
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <img
              src={workshop.image}
              alt={workshop.title}
              className="w-full h-96 object-cover rounded-lg mb-8"
            />

            <h1 className="text-4xl font-bold text-gray-800 mb-4">{workshop.title}</h1>
            <p className="text-lg text-gray-600 mb-8">{workshop.description}</p>

            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">What You'll Learn</h2>
              <ul className="space-y-2">
                {workshop.whatYouWillLearn.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-primary-pink mr-2">✓</span>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <p className="text-sm text-gray-600">Date</p>
                <p className="text-lg font-semibold text-gray-800">{workshop.date}</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <p className="text-sm text-gray-600">Time</p>
                <p className="text-lg font-semibold text-gray-800">{workshop.time}</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <p className="text-sm text-gray-600">Duration</p>
                <p className="text-lg font-semibold text-gray-800">{workshop.duration}</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <p className="text-sm text-gray-600">Instructor</p>
                <p className="text-lg font-semibold text-gray-800">{workshop.instructor}</p>
              </div>
            </div>

            {workshop.materialsIncluded && (
              <div className="bg-pink-50 border border-pink-200 rounded-lg p-4 mb-8">
                <p className="text-gray-700">
                  <strong>✓ All materials included</strong> - You don't need to bring anything!
                </p>
              </div>
            )}
          </div>

          {/* Registration Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-24">
              <div className="text-center mb-6">
                <p className="text-4xl font-bold text-primary-purple mb-2">
                  ₹{workshop.price}
                </p>
                <p className="text-sm text-gray-600">
                  {workshop.currentParticipants} of {workshop.maxParticipants} spots filled
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-pink"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-pink"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-pink"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-pink"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary-pink hover:bg-pink-600 text-white py-3 px-6 rounded-lg font-semibold transition"
                >
                  Register Now
                </button>
              </form>

              <p className="text-xs text-gray-500 text-center mt-4">
                Payment can be made at the store or via bank transfer
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkshopDetail;

