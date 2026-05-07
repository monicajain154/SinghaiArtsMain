import { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getProductById, getProducts } from '../utils/data';
import ProductCard from '../components/ProductCard';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [products, setProducts] = useState([]);
    const [product, setProduct] = useState(null);
    const [showEnquiryForm, setShowEnquiryForm] = useState(
        () => searchParams.get('enquiry') === 'true'
    );
    const [enquiryForm, setEnquiryForm] = useState({
        name: '',
        phone: '',
        email: '',
        message: '',
    });

    useEffect(() => {
        const loadProducts = async () => {
            try {
                const res = await fetch('/api/products');
                const data = await res.json();
                setProducts(data);
                const prod = data.find((p) => p.id === parseInt(id));
                setProduct(prod);
            } catch (error) {
                console.error('Error loading products:', error);
                const data = getProducts();
                setProducts(data);
                setProduct(getProductById(id));
            }
        };
        loadProducts();
    }, [id]);

    const relatedProducts = products
        .filter((p) => p.category === product?.category && p.id !== product?.id)
        .slice(0, 4);

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h2>
                    <button
                        onClick={() => navigate('/shop')}
                        className="bg-primary-pink text-white px-6 py-2 rounded-lg hover:bg-pink-600 transition"
                    >
                        Back to Shop
                    </button>
                </div>
            </div>
        );
    }

    const handleAddToCart = () => {
        addToCart(product, quantity);
        alert('Product added to cart!');
    };

    const handleEnquirySubmit = (e) => {
        e.preventDefault();
        // In production, this would send to backend
        alert('Enquiry submitted! We will contact you soon.');
        setShowEnquiryForm(false);
        setEnquiryForm({ name: '', phone: '', email: '', message: '' });
    };

    return (
        <div className="min-h-screen py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Breadcrumb */}
                <nav className="mb-6 text-sm text-gray-600">
                    <span
                        onClick={() => navigate('/')}
                        className="cursor-pointer hover:text-primary-pink"
                    >
                        Home
                    </span>
                    {' / '}
                    <span
                        onClick={() => navigate('/shop')}
                        className="cursor-pointer hover:text-primary-pink"
                    >
                        Shop
                    </span>
                    {' / '}
                    <span className="text-gray-800">{product.name}</span>
                </nav>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                    {/* Product Images */}
                    <div>
                        <div className="bg-gray-100 rounded-lg overflow-hidden aspect-square mb-4">
                            <img
                                src={product.image || 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=800&fit=crop&q=80'}
                                alt={product.name}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Product Info */}
                    <div>
                        <h1 className="text-4xl font-bold text-gray-800 mb-4">{product.name}</h1>
                        <p className="text-lg text-gray-600 mb-4">{product.category}</p>

                        <div className="mb-6">
                            <div className="flex items-center gap-4 mb-4">
                                <span className="text-3xl font-bold text-primary-purple">₹{product.price}</span>
                                {product.originalPrice && (
                                    <span className="text-xl text-gray-400 line-through">
                                        ₹{product.originalPrice}
                                    </span>
                                )}
                                {product.discount && (
                                    <span className="bg-primary-pink text-white px-3 py-1 rounded text-sm font-semibold">
                                        {product.discount}% OFF
                                    </span>
                                )}
                            </div>
                        </div>

                        <p className="text-gray-700 mb-8 leading-relaxed">{product.description}</p>

                        {/* Quantity Selector */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-100"
                                >
                                    -
                                </button>
                                <span className="text-lg font-semibold w-12 text-center">{quantity}</span>
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-100"
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-6">
                            <button
                                onClick={handleAddToCart}
                                disabled={product.quantity <= 0}
                                className={`flex-1 py-3 px-6 rounded-lg font-semibold transition ${
                                    product.quantity <= 0
                                        ? 'bg-gray-400 cursor-not-allowed text-gray-200'
                                        : 'bg-primary-pink hover:bg-pink-600 text-white'
                                }`}
                            >
                                {product.quantity <= 0 ? 'Out of Stock' : 'Add to Cart'}
                            </button>
                            <button
                                onClick={() => setShowEnquiryForm(true)}
                                className="flex-1 border-2 border-primary-purple text-primary-purple hover:bg-primary-purple hover:text-white py-3 px-6 rounded-lg font-semibold transition"
                            >
                                Send Enquiry
                            </button>
                        </div>

                        {/* Product Details */}
                        <div className="border-t pt-6">
                            <h3 className="font-semibold text-gray-800 mb-2">Product Details</h3>
                            <ul className="space-y-2 text-gray-600">
                                <li>• High quality materials</li>
                                <li>• Suitable for all skill levels</li>
                                <li>• Fast delivery available</li>
                                <li>• COD and Pickup options</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Enquiry Form Modal */}
                {showEnquiryForm && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                        <div className="bg-white rounded-lg max-w-md w-full p-6">
                            <h2 className="text-2xl font-bold mb-4 text-gray-800">Product Enquiry</h2>
                            <form onSubmit={handleEnquirySubmit}>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Name *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={enquiryForm.name}
                                            onChange={(e) =>
                                                setEnquiryForm({ ...enquiryForm, name: e.target.value })
                                            }
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-pink"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Phone *
                                        </label>
                                        <input
                                            type="tel"
                                            required
                                            value={enquiryForm.phone}
                                            onChange={(e) =>
                                                setEnquiryForm({ ...enquiryForm, phone: e.target.value })
                                            }
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-pink"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            value={enquiryForm.email}
                                            onChange={(e) =>
                                                setEnquiryForm({ ...enquiryForm, email: e.target.value })
                                            }
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-pink"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Message *
                                        </label>
                                        <textarea
                                            required
                                            rows="4"
                                            value={enquiryForm.message}
                                            onChange={(e) =>
                                                setEnquiryForm({ ...enquiryForm, message: e.target.value })
                                            }
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-pink"
                                            placeholder="Tell us about your requirements..."
                                        />
                                    </div>
                                </div>
                                <div className="flex gap-4 mt-6">
                                    <button
                                        type="submit"
                                        className="flex-1 bg-primary-pink hover:bg-pink-600 text-white py-2 px-4 rounded-lg font-semibold transition"
                                    >
                                        Submit Enquiry
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setShowEnquiryForm(false)}
                                        className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg font-semibold hover:bg-gray-50 transition"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <section>
                        <h2 className="text-3xl font-bold mb-8 text-gray-800">Related Products</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {relatedProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

export default ProductDetail;

