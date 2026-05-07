import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../utils/data';

const Offers = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error('Error loading products:', error);
        setProducts(getProducts());
      }
    };
    loadProducts();
  }, []);

  const offers = [
    {
      id: 1,
      title: 'Festival Special - Up to 30% OFF',
      description: 'Celebrate with us! Get amazing discounts on selected art supplies.',
      discount: 30,
      validUntil: '2024-12-31',
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=1200&h=400&fit=crop&q=80',
    },
    {
      id: 2,
      title: 'Student Discount - 20% OFF',
      description: 'Show your student ID and get 20% off on all products.',
      discount: 20,
      validUntil: '2025-01-31',
      image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=1200&h=400&fit=crop&q=80',
    },
    {
      id: 3,
      title: 'Combo Pack Deals',
      description: 'Buy combo packs and save more! Perfect starter kits available.',
      discount: 25,
      validUntil: '2024-12-25',
      image: 'https://images.unsplash.com/photo-1513364776144-60967b0fccf1?w=1200&h=400&fit=crop&q=80',
    },
  ];

  const discountedProducts = products.filter((p) => p.discount);

  return (
    <div className="min-h-screen py-16 bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-text-primary mb-4">Special Offers & Promotions</h1>
          <p className="text-text-secondary">Don't miss out on these amazing deals!</p>
        </div>

        {/* Featured Offers */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-text-primary mb-8">Featured Offers</h2>
          <div className="space-y-6">
            {offers.map((offer) => (
              <div
                key={offer.id}
                className="bg-gradient-to-r from-primary-pink to-primary-purple rounded-lg overflow-hidden shadow-lg"
              >
                <div className="md:flex">
                  <div className="md:w-1/3">
                    <img
                      src={offer.image}
                      alt={offer.title}
                      className="w-full h-48 md:h-full object-cover"
                    />
                  </div>
                  <div className="md:w-2/3 p-8 text-white">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-2xl font-bold">{offer.title}</h3>
                      <span className="bg-white text-primary-pink px-4 py-1 rounded-full font-bold text-lg">
                        {offer.discount}% OFF
                      </span>
                    </div>
                    <p className="text-pink-100 mb-4">{offer.description}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-sm">
                        Valid until: <strong>{offer.validUntil}</strong>
                      </p>
                      <Link
                        to="/shop"
                        className="bg-white text-primary-pink px-6 py-2 rounded-lg font-semibold hover:bg-pink-50 transition"
                      >
                        Shop Now
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Discounted Products */}
        <section>
          <h2 className="text-3xl font-bold text-text-primary mb-8">Products on Sale</h2>
          {discountedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {discountedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <p className="text-text-secondary text-center py-12">No products on sale at the moment.</p>
          )}
        </section>

        {/* Clearance Section */}
        <section className="mt-16 bg-white rounded-lg p-12 text-center border border-gray-100">
          <h2 className="text-3xl font-bold text-text-primary mb-4">Clearance Sale</h2>
          <p className="text-text-secondary mb-6">
            Limited stock items at unbeatable prices. Shop now before they're gone!
          </p>
          <Link
            to="/shop?filter=clearance"
            className="inline-block bg-primary-purple hover:bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold transition"
          >
            View Clearance Items
          </Link>
        </section>
      </div>
    </div>
  );
};

export default Offers;

