import { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      category: 'Products',
      questions: [
        {
          q: 'What brands do you carry?',
          a: 'We carry a wide range of trusted Singhai Art\'s brands including both international and Indian manufacturers. Visit our store or browse online to see our complete selection.',
        },
        {
          q: 'Do you have student-grade supplies?',
          a: 'Yes! We offer both student-grade and professional-grade supplies. Our team can help you choose the right products based on your needs and budget.',
        },
        {
          q: 'Can I see products before buying?',
          a: 'Absolutely! You can visit our store in Indore to see and feel the products. We also offer detailed product descriptions and images online.',
        },
      ],
    },
    {
      category: 'Orders',
      questions: [
        {
          q: 'How do I place an order?',
          a: 'You can add products to your cart and proceed to checkout. Fill in your details and submit the order. We accept Cash on Delivery (COD) and store pickup.',
        },
        {
          q: 'Is online payment available?',
          a: 'Currently, we accept Cash on Delivery (COD) for home delivery and payment at store for pickup. Online payment options will be available soon.',
        },
        {
          q: 'Can I modify or cancel my order?',
          a: 'Please contact us immediately after placing your order. We can help modify or cancel orders that haven\'t been processed yet.',
        },
        {
          q: 'What is your return policy?',
          a: 'We accept returns within 7 days of purchase for unopened products in original packaging. Please visit our Returns Policy page for detailed information.',
        },
      ],
    },
    {
      category: 'Delivery & Pickup',
      questions: [
        {
          q: 'Do you offer home delivery?',
          a: 'Yes! We offer home delivery within Indore. Delivery charges may apply based on location. Free delivery available for orders above a certain amount.',
        },
        {
          q: 'How long does delivery take?',
          a: 'Standard delivery within Indore takes 2-3 business days. Express delivery options may be available - contact us for details.',
        },
        {
          q: 'Can I pick up my order at the store?',
          a: 'Yes! You can select store pickup during checkout. We\'ll notify you when your order is ready for pickup.',
        },
        {
          q: 'What are your store hours?',
          a: 'We are open Monday to Saturday from 10:00 AM to 8:00 PM. We are closed on Sundays.',
        },
      ],
    },
    {
      category: 'Bulk Orders & Custom Requests',
      questions: [
        {
          q: 'Do you offer bulk order discounts?',
          a: 'Yes! We offer special pricing for bulk orders. Please contact us with your requirements and we\'ll provide a customized quote.',
        },
        {
          q: 'Can you source custom art supplies?',
          a: 'We can help source custom or special art supplies. Send us an enquiry with your requirements and we\'ll do our best to help.',
        },
        {
          q: 'Do you supply to schools or institutions?',
          a: 'Yes! We have special arrangements for schools, colleges, and art institutions. Contact us for institutional pricing and delivery options.',
        },
      ],
    },
  ];

  const toggleFAQ = (categoryIndex, questionIndex) => {
    const index = `${categoryIndex}-${questionIndex}`;
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Frequently Asked Questions</h1>
          <p className="text-gray-600">Find answers to common questions</p>
        </div>

        <div className="space-y-8">
          {faqs.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">{category.category}</h2>
              <div className="space-y-4">
                {category.questions.map((faq, questionIndex) => {
                  const index = `${categoryIndex}-${questionIndex}`;
                  const isOpen = openIndex === index;
                  return (
                    <div
                      key={questionIndex}
                      className="bg-white rounded-lg shadow-md overflow-hidden"
                    >
                      <button
                        onClick={() => toggleFAQ(categoryIndex, questionIndex)}
                        className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition"
                      >
                        <span className="font-semibold text-gray-800">{faq.q}</span>
                        <span
                          className={`text-primary-pink text-xl transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        >
                          ▼
                        </span>
                      </button>
                      {isOpen && (
                        <div className="px-6 py-4 bg-gray-50 border-t">
                          <p className="text-gray-700">{faq.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-pink-50 border border-pink-200 rounded-lg p-6 text-center">
          <p className="text-gray-700 mb-4">
            Still have questions? We're here to help!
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

export default FAQ;

