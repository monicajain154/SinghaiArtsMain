import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { getCategories, getProducts } from '../utils/data';
import { HiSparkles, HiTruck, HiCurrencyRupee, HiStar, HiLocationMarker, HiPhone, HiClock, HiArrowRight, HiScissors, HiPhotograph } from 'react-icons/hi';
import { FaPalette, FaPaintBrush } from 'react-icons/fa';
import { GiCandleFlame, GiGemNecklace, GiSparkles } from 'react-icons/gi';

const Home = () => {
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

    const featuredProducts = products.slice(0, 6);
    const newArrivals = products.filter((p) => p.isNew).slice(0, 4);

    const categoryIcons = [
        <FaPalette key="palette" />,
        <GiCandleFlame key="candle" />,
        <GiGemNecklace key="gem" />,
        <FaPaintBrush key="brush" />,
        <HiScissors key="cut" />,
        <HiPhotograph key="frame" />,
        <GiSparkles key="glitter" />,
        <FaPalette key="palette2" />,
        <GiCandleFlame key="candle2" />,
        <GiGemNecklace key="gem2" />,
        <FaPaintBrush key="brush2" />,
        <HiScissors key="cut2" />,
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Banner */}
            <section className="bg-gradient-to-r from-pink-50 via-purple-50 to-pink-50 py-20 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 text-text-primary">
                        All Your Resin Art and Candle Making Needs
                    </h1>
                    <p className="text-xl md:text-2xl mb-8 text-text-secondary">
                        Under one roof at wholesale prices
                    </p>
                    <Link
                        to="/shop"
                        className="inline-flex items-center space-x-2 bg-primary-pink text-white px-8 py-3 rounded-lg font-semibold hover:bg-pink-600 transition shadow-md"
                    >
                        <span>View Collection</span>
                        <HiArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-12 bg-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="flex items-center space-x-4 p-6 bg-light-bg rounded-lg">
                            <div className="bg-primary-pink/10 p-3 rounded-full">
                                <HiTruck className="w-8 h-8 text-primary-pink" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-text-primary">Shipping</h3>
                                <p className="text-sm text-text-secondary">Pan India</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4 p-6 bg-light-bg rounded-lg">
                            <div className="bg-primary-purple/10 p-3 rounded-full">
                                <HiCurrencyRupee className="w-8 h-8 text-primary-purple" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-text-primary">Affordable Price</h3>
                                <p className="text-sm text-text-secondary">Best Quality</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4 p-6 bg-light-bg rounded-lg">
                            <div className="bg-primary-pink/10 p-3 rounded-full">
                                <HiStar className="w-8 h-8 text-primary-pink" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-text-primary">Best Quality</h3>
                                <p className="text-sm text-text-secondary">Shop With Confidence</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Categories */}
            <section className="py-16 bg-light-bg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12 text-text-primary">
                        Popular Categories
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {getCategories().slice(0, 12).map((category, index) => (
                            <Link
                                key={category.id}
                                to={`/category/${category.slug}`}
                                className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition text-center group border border-gray-100"
                            >
                                <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center text-primary-pink text-2xl group-hover:scale-110 transition group-hover:from-pink-200 group-hover:to-purple-200">
                                    {categoryIcons[index] || <FaPalette />}
                                </div>
                                <h3 className="font-semibold text-sm text-text-primary group-hover:text-primary-pink transition">
                                    {category.name}
                                </h3>
                            </Link>
                        ))}
                    </div>
                    <div className="text-center mt-8">
                        <Link
                            to="/shop"
                            className="inline-flex items-center space-x-1 text-primary-purple hover:text-primary-pink font-semibold"
                        >
                            <span>View All Categories</span>
                            <HiArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* New Arrivals */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-3xl font-bold text-text-primary">New Arrivals</h2>
                        <Link
                            to="/shop?filter=new"
                            className="inline-flex items-center space-x-1 text-primary-purple hover:text-primary-pink font-semibold"
                        >
                            <span>View All</span>
                            <HiArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {newArrivals.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Best Sellers */}
            <section className="py-16 bg-light-bg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-3xl font-bold text-text-primary">Best Sellers</h2>
                        <Link
                            to="/shop?filter=bestseller"
                            className="inline-flex items-center space-x-1 text-primary-purple hover:text-primary-pink font-semibold"
                        >
                            <span>View All</span>
                            <HiArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {featuredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Offers Section */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-8 text-text-primary">
                        Special Offers
                    </h2>
                    <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg p-8 text-center border border-pink-200">
                        <HiSparkles className="w-12 h-12 text-primary-pink mx-auto mb-4" />
                        <h3 className="text-2xl font-bold mb-4 text-text-primary">Up to 30% OFF on Selected Items</h3>
                        <p className="mb-6 text-lg text-text-secondary">Shop now and save on premium art supplies</p>
                        <Link
                            to="/offers"
                            className="inline-flex items-center space-x-2 bg-primary-pink text-white px-8 py-3 rounded-lg font-semibold hover:bg-pink-600 transition"
                        >
                            <span>View Offers</span>
                            <HiArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Store Location */}
            <section className="py-16 bg-light-bg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-8 text-text-primary">
                        Visit Our Store in Indore
                    </h2>
                    <div className="bg-white rounded-lg shadow-sm p-8 max-w-2xl mx-auto border border-gray-100">
                        <div className="space-y-4">
                            <div className="flex items-start space-x-3">
                                <HiLocationMarker className="w-6 h-6 text-primary-pink mt-1" />
                                <div>
                                    <p className="font-semibold text-text-primary mb-1">Address</p>
                                    <p className="text-text-secondary">73, Uday Nagar, Indore, Madhya Pradesh 452016</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <HiPhone className="w-6 h-6 text-primary-pink mt-1" />
                                <div>
                                    <p className="font-semibold text-text-primary mb-1">Phone</p>
                                    <p className="text-text-secondary">+91 8319098717, +91 8602086850</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <HiClock className="w-6 h-6 text-primary-pink mt-1" />
                                <div>
                                    <p className="font-semibold text-text-primary mb-1">Hours</p>
                                    <p className="text-text-secondary">Mon-Sat: 10:00 AM - 8:00 PM</p>
                                </div>
                            </div>
                        </div>
                        <Link
                            to="/store-locator"
                            className="inline-flex items-center space-x-2 mt-6 bg-primary-purple text-white px-6 py-2 rounded-lg hover:bg-purple-600 transition"
                        >
                            <span>Get Directions</span>
                            <HiArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;

