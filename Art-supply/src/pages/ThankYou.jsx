import { Link, useLocation } from 'react-router-dom';

const ThankYou = () => {
  const location = useLocation();
  const orderData = location.state?.orderData;

  return (
    <div className="min-h-screen py-16 flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-12 h-12 text-green-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          <h1 className="text-4xl font-bold text-gray-800 mb-4">Thank You!</h1>
          <p className="text-xl text-gray-600 mb-8">
            Your order has been placed successfully.
          </p>

          {orderData && (
            <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
              <h2 className="font-semibold text-gray-800 mb-4">Order Details</h2>
              <div className="space-y-2 text-gray-600">
                <p>
                  <strong>Name:</strong> {orderData.name}
                </p>
                <p>
                  <strong>Phone:</strong> {orderData.phone}
                </p>
                {orderData.email && (
                  <p>
                    <strong>Email:</strong> {orderData.email}
                  </p>
                )}
                <p>
                  <strong>Delivery:</strong>{' '}
                  {orderData.deliveryOption === 'delivery' ? 'Home Delivery' : 'Store Pickup'}
                </p>
              </div>
            </div>
          )}

          <div className="bg-pink-50 border border-pink-200 rounded-lg p-4 mb-8">
            <p className="text-gray-700">
              <strong>What's Next?</strong>
            </p>
            <p className="text-sm text-gray-600 mt-2">
              {orderData?.deliveryOption === 'pickup'
                ? 'We will contact you when your order is ready for pickup at our store.'
                : 'We will contact you shortly to confirm your order and delivery details. Payment will be collected on delivery (COD).'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/shop"
              className="bg-primary-pink hover:bg-pink-600 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              Continue Shopping
            </Link>
            <Link
              to="/"
              className="border-2 border-primary-purple text-primary-purple hover:bg-primary-purple hover:text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;

