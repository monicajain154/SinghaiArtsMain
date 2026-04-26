import { Link } from 'react-router-dom';
import { HiLocationMarker, HiPhone, HiMail, HiQuestionMarkCircle, HiShoppingBag, HiPhotograph, HiAcademicCap, HiInformationCircle } from 'react-icons/hi';
import { FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-light-bg border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-primary-pink to-primary-purple bg-clip-text text-transparent mb-4">
              Singhai Art's
            </h3>
            <p className="text-text-secondary text-sm">
              Produce and supply various Handicraft items all over the world which were very attractive
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-text-primary">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="flex items-center space-x-2 text-text-secondary hover:text-primary-pink transition">
                  <HiInformationCircle className="w-4 h-4" />
                  <span>About us</span>
                </Link>
              </li>
              <li>
                <Link to="/shop" className="flex items-center space-x-2 text-text-secondary hover:text-primary-pink transition">
                  <HiShoppingBag className="w-4 h-4" />
                  <span>Latest products</span>
                </Link>
              </li>
              <li>
                <Link to="/faq" className="flex items-center space-x-2 text-text-secondary hover:text-primary-pink transition">
                  <HiQuestionMarkCircle className="w-4 h-4" />
                  <span>FAQ</span>
                </Link>
              </li>
              <li>
                <Link to="/contact" className="flex items-center space-x-2 text-text-secondary hover:text-primary-pink transition">
                  <HiMail className="w-4 h-4" />
                  <span>Contact Us</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-semibold mb-4 text-text-primary">Customer Service</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/faq" className="text-text-secondary hover:text-primary-pink transition">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/policies" className="text-text-secondary hover:text-primary-pink transition">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/policies" className="text-text-secondary hover:text-primary-pink transition">
                  Returns Policy
                </Link>
              </li>
              <li>
                <Link to="/policies" className="text-text-secondary hover:text-primary-pink transition">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4 text-text-primary">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <HiLocationMarker className="w-5 h-5 text-primary-pink mt-0.5" />
                <span className="text-text-secondary">
                  73, Uday Nagar, Indore, Madhya Pradesh 452016
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <HiPhone className="w-5 h-5 text-primary-pink" />
                <div className="flex flex-col">
                  <a href="tel:+918319098717" className="text-text-secondary hover:text-primary-pink transition">
                    +91 8319098717
                  </a>
                  <a href="tel:+918602086850" className="text-text-secondary hover:text-primary-pink transition">
                    +91 8602086850
                  </a>
                </div>
              </li>
              <li className="flex items-center space-x-2">
                <HiMail className="w-5 h-5 text-primary-pink" />
                <a href="mailto:singhaiarts12@gmailcom" className="text-text-secondary hover:text-primary-pink transition">
                  singhaiarts12@gmailcom
                </a>
              </li>
              <li className="pt-2">
                <a
                  href="https://wa.me/917987574121"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition"
                >
                  <FaWhatsapp className="w-5 h-5" />
                  <span>WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-text-secondary">
          <p>&copy; {new Date().getFullYear()} <strong>Singhai Art's</strong> Made With ❤️ By <strong>Monica Jain</strong>.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

