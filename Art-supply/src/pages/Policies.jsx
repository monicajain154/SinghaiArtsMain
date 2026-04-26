const Policies = () => {
  const policies = [
    {
      title: 'Shipping Policy',
      content: `
        <h2>Delivery Areas</h2>
        <p>We currently offer delivery within Indore city limits. Delivery charges may apply based on location and order value.</p>
        
        <h2>Delivery Time</h2>
        <p>Standard delivery takes 2-3 business days. Orders placed before 2 PM are processed the same day.</p>
        
        <h2>Free Delivery</h2>
        <p>Free delivery is available for orders above ₹1000 within Indore city limits.</p>
        
        <h2>Order Tracking</h2>
        <p>You will receive updates via phone/SMS regarding your order status and delivery schedule.</p>
      `,
    },
    {
      title: 'Returns & Refunds Policy',
      content: `
        <h2>Return Period</h2>
        <p>Returns are accepted within 7 days of purchase for unopened products in original packaging.</p>
        
        <h2>Eligible Items</h2>
        <p>Only unused products in original, unopened packaging with all tags and labels intact are eligible for return.</p>
        
        <h2>Non-Returnable Items</h2>
        <p>Custom orders, personalized items, and opened products cannot be returned unless defective.</p>
        
        <h2>Refund Process</h2>
        <p>Refunds will be processed within 5-7 business days after we receive and verify the returned product. Refunds will be issued via the original payment method or store credit.</p>
        
        <h2>Defective Products</h2>
        <p>If you receive a defective or damaged product, please contact us immediately. We will arrange for replacement or refund.</p>
      `,
    },
    {
      title: 'Terms & Conditions',
      content: `
        <h2>Order Acceptance</h2>
        <p>All orders are subject to product availability. We reserve the right to refuse or cancel any order.</p>
        
        <h2>Pricing</h2>
        <p>All prices are in Indian Rupees (INR) and are subject to change without notice. We reserve the right to correct pricing errors.</p>
        
        <h2>Payment</h2>
        <p>We accept Cash on Delivery (COD) for home delivery and cash/card payments at store for pickup orders.</p>
        
        <h2>Product Information</h2>
        <p>We strive to provide accurate product descriptions and images. However, actual colors may vary slightly due to display settings.</p>
        
        <h2>Limitation of Liability</h2>
        <p>Singhai Arts shall not be liable for any indirect, incidental, or consequential damages arising from the use of our products or services.</p>
      `,
    },
    {
      title: 'Privacy Policy',
      content: `
        <h2>Information We Collect</h2>
        <p>We collect information that you provide directly to us, including name, phone number, email address, and delivery address when you place an order or contact us.</p>
        
        <h2>How We Use Your Information</h2>
        <p>We use your information to process orders, communicate with you about your orders, respond to your inquiries, and improve our services.</p>
        
        <h2>Information Sharing</h2>
        <p>We do not sell, trade, or rent your personal information to third parties. We may share information with delivery partners solely for order fulfillment purposes.</p>
        
        <h2>Data Security</h2>
        <p>We implement appropriate security measures to protect your personal information. However, no method of transmission over the internet is 100% secure.</p>
        
        <h2>Contact Us</h2>
        <p>If you have questions about this Privacy Policy, please contact us at info@singhaiarts.com</p>
      `,
    },
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Terms & Policies</h1>
          <p className="text-gray-600">Please read our policies carefully</p>
        </div>

        <div className="space-y-8">
          {policies.map((policy, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">{policy.title}</h2>
              <div
                className="prose max-w-none text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: policy.content }}
              />
            </div>
          ))}
        </div>

        <div className="mt-12 bg-pink-50 border border-pink-200 rounded-lg p-6 text-center">
          <p className="text-gray-700 mb-4">
            Questions about our policies? We're here to help!
          </p>
          <a
            href="/contact"
            className="inline-block bg-primary-pink hover:bg-pink-600 text-white px-6 py-2 rounded-lg font-semibold transition"
          >
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default Policies;

