import { useState } from 'react';
import { HiLocationMarker, HiPhone, HiMail, HiClock, HiPaperAirplane } from 'react-icons/hi';
import { FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // In production, this would send to backend
    console.log('Contact form submitted:', formData);
    alert('Thank you for contacting us! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen py-16 bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-text-primary mb-4">Contact Us</h1>
          <p className="text-text-secondary">If you have any question, please contact us at info@artsupplyindore.com</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-lg shadow-sm p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-text-primary mb-6">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-pink focus:border-transparent bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-pink focus:border-transparent bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Phone *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-pink focus:border-transparent bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-pink focus:border-transparent bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Message *
                </label>
                <textarea
                  name="message"
                  required
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-pink focus:border-transparent bg-white"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center space-x-2 bg-primary-pink hover:bg-pink-600 text-white py-3 px-6 rounded-lg font-semibold transition"
              >
                <HiPaperAirplane className="w-5 h-5" />
                <span>Send Message</span>
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div>
            <div className="bg-white rounded-lg shadow-sm p-8 mb-6 border border-gray-100">
              <h2 className="text-2xl font-bold text-text-primary mb-6">Get in Touch</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-text-primary mb-2 flex items-center">
                    <HiLocationMarker className="w-6 h-6 text-primary-pink mr-3" />
                    Address
                  </h3>
                  <p className="text-text-secondary ml-9">73, Uday Nagar, Indore, Madhya Pradesh 452016</p>
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary mb-2 flex items-center">
                    <HiPhone className="w-6 h-6 text-primary-pink mr-3" />
                    Phone
                  </h3>
                  <div className="ml-9 space-y-1">
                    <a
                      href="tel:+918319098717"
                      className="block text-primary-pink hover:text-primary-purple transition"
                    >
                      +91 8319098717
                    </a>
                    <a
                      href="tel:+918602086850"
                      className="block text-primary-pink hover:text-primary-purple transition"
                    >
                      +91 8602086850
                    </a>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary mb-2 flex items-center">
                    <HiMail className="w-6 h-6 text-primary-pink mr-3" />
                    Email
                  </h3>
                  <a
                    href="mailto:info@artsupplyindore.com"
                    className="text-primary-pink hover:text-primary-purple ml-9 transition"
                  >
                    info@artsupplyindore.com
                  </a>
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary mb-2 flex items-center">
                    <HiClock className="w-6 h-6 text-primary-pink mr-3" />
                    Business Hours
                  </h3>
                  <p className="text-text-secondary ml-9">
                    Monday - Saturday: 10:00 AM - 8:00 PM
                    <br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>

            {/* WhatsApp Button */}
            <div className="bg-white rounded-lg shadow-sm p-8 border border-gray-100">
              <h3 className="text-xl font-bold text-text-primary mb-4">Quick Contact</h3>
              <a
                href="https://wa.me/917987574121"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 w-full bg-green-500 hover:bg-green-600 text-white py-3 px-6 rounded-lg font-semibold transition mb-4"
              >
                <FaWhatsapp className="w-5 h-5" />
                <span>Chat on WhatsApp</span>
              </a>
              <p className="text-sm text-text-secondary text-center">
                Get instant responses to your queries
              </p>
            </div>

            {/* Map Placeholder */}
            <div className="bg-light-gray rounded-lg h-64 mt-6 flex items-center justify-center text-text-secondary border border-gray-200">
              Map will be integrated here
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

