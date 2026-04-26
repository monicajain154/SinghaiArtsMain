import { useState } from 'react';

const Enquiry = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    enquiryType: 'general',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const enquiry = {
      id: Date.now(),
      ...formData,
      resolved: false,
      date: new Date().toISOString(),
    };

    const saveEnquiry = async () => {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(enquiry),
      });

      if (!response.ok) {
        throw new Error('Failed to save enquiry to backend');
      }

      return response.json();
    };

    try {
      await saveEnquiry();
      alert('Thank you for your enquiry! We will contact you soon.');
    } catch (error) {
      const existingEnquiries = JSON.parse(localStorage.getItem('enquiries') || '[]');
      localStorage.setItem('enquiries', JSON.stringify([...existingEnquiries, enquiry]));
      alert('Thank you for your enquiry! Your message was saved locally because the backend was unavailable.');
    }

    setFormData({
      name: '',
      phone: '',
      email: '',
      message: '',
      enquiryType: 'general',
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Send Us an Enquiry</h1>
          <p className="text-gray-600">
            Have questions or need custom orders? We're here to help!
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Enquiry Type *
              </label>
              <select
                name="enquiryType"
                required
                value={formData.enquiryType}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-pink focus:border-transparent"
              >
                <option value="general">General Enquiry</option>
                <option value="bulk">Bulk Order</option>
                <option value="custom">Custom Art Supplies</option>
                <option value="workshop">Workshop Information</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-pink focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-pink focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-pink focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Message *
              </label>
              <textarea
                name="message"
                required
                rows="6"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your requirements, questions, or how we can help..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-pink focus:border-transparent"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary-pink hover:bg-pink-600 text-white py-3 px-6 rounded-lg font-semibold transition"
            >
              Submit Enquiry
            </button>
          </form>

          <div className="mt-8 pt-8 border-t">
            <p className="text-sm text-gray-600 text-center">
              Or contact us directly:{' '}
              <a href="tel:+91XXXXXXXXXX" className="text-primary-pink hover:text-primary-purple">
                +91 XXXXXXXXXX
              </a>
              {' / '}
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-pink hover:text-primary-purple"
              >
                WhatsApp
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Enquiry;

