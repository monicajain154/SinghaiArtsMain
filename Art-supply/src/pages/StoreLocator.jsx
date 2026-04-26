const StoreLocator = () => {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Store Locator</h1>
          <p className="text-gray-600">Visit us at our Indore location</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Store Information */}
          <div>
            <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Singhai Arts</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                    <span className="text-2xl mr-3">📍</span> Address
                  </h3>
                  <p className="text-gray-600 ml-10">
                    73, Uday Nagar, Indore, Madhya Pradesh
                    <br />
                    India
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                    <span className="text-2xl mr-3">📞</span> Phone
                  </h3>
                  <a
                    href="tel:+918319098717"
                    className="text-primary-pink hover:text-primary-purple ml-10"
                  >
                    +91 8319098717
                  </a>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                    <span className="text-2xl mr-3">✉️</span> Email
                  </h3>
                  <a
                    href="mailto:info@singhaiarts.com"
                    className="text-primary-pink hover:text-primary-purple ml-10"
                  >
                    singhaiarts12@gmailcom
                  </a>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                    <span className="text-2xl mr-3">🕒</span> Business Hours
                  </h3>
                  <div className="ml-10 text-gray-600">
                    <p>Monday - Saturday: 10:00 AM - 8:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-pink-50 border border-pink-200 rounded-lg p-6">
              <h3 className="font-semibold text-gray-800 mb-3">Store Pickup Available</h3>
              <p className="text-gray-600 text-sm">
                You can place orders online and pick them up at our store. We'll notify you when
                your order is ready!
              </p>
            </div>
          </div>

          {/* Map */}
          <div>
            <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center text-gray-500 mb-6">
              <div className="text-center">
                <p className="text-lg mb-2">Map Integration</p>
                <p className="text-sm">Google Maps will be integrated here</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Get Directions</h3>
              <a
                href="https://maps.app.goo.gl/Q3K2Wbr82ya6uvvPA"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-primary-purple hover:bg-purple-600 text-white text-center py-3 px-6 rounded-lg font-semibold transition mb-4"
              >
                Open in Google Maps
              </a>
              <p className="text-sm text-gray-600 text-center">
                Click the button above to get turn-by-turn directions to our store
              </p>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 bg-gradient-to-r from-primary-pink to-primary-purple rounded-lg p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-4">Can't Visit Us?</h2>
          <p className="mb-6 text-pink-100">
            No problem! We offer home delivery and online ordering. Browse our products and place
            your order today.
          </p>
          <a
            href="/shop"
            className="inline-block bg-white text-primary-pink px-8 py-3 rounded-lg font-semibold hover:bg-pink-50 transition"
          >
            Shop Online
          </a>
        </div>
      </div>
    </div>
  );
};

export default StoreLocator;

