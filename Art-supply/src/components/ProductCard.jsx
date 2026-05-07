import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { HiShoppingCart, HiQuestionMarkCircle } from 'react-icons/hi';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product, 1);
    };

    return (
        <Link to={`/product/${product.id}`} className="group">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300 border border-gray-100">
                {/* Product Image */}
                <div className="relative overflow-hidden bg-light-gray aspect-square">
                    <img
                        src={product.image || 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=800&fit=crop&q=80'}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {product.isNew && (
                        <span className="absolute top-2 left-2 bg-primary-pink text-white text-xs px-2 py-1 rounded font-medium">
                            New
                        </span>
                    )}
                    {product.discount && (
                        <span className="absolute top-2 right-2 bg-primary-purple text-white text-xs px-2 py-1 rounded font-medium">
                            {product.discount}% OFF
                        </span>
                    )}
                </div>

                {/* Product Info */}
                <div className="p-4">
                    <h3 className="font-semibold text-text-primary mb-2 line-clamp-2 group-hover:text-primary-pink transition min-h-[3rem]">
                        {product.name}
                    </h3>
                    <p className="text-sm text-text-secondary mb-2">{product.category}</p>
                    <div className="flex items-center justify-between mb-3">
                        <div>
                            <span className="text-lg font-bold text-primary-purple">₹{product.price}</span>
                            {product.originalPrice && (
                                <span className="text-sm text-text-secondary line-through ml-2">
                                    ₹{product.originalPrice}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                        <button
                            onClick={handleAddToCart}
                            disabled={product.quantity <= 0}
                            className={`flex-1 flex items-center justify-center space-x-1 py-2 px-4 rounded-lg transition font-medium text-sm ${
                                product.quantity <= 0
                                    ? 'bg-gray-400 cursor-not-allowed text-gray-200'
                                    : 'bg-primary-pink hover:bg-pink-600 text-white'
                            }`}
                        >
                            <HiShoppingCart className="w-4 h-4" />
                            <span>{product.quantity <= 0 ? 'Out of Stock' : 'Add to Cart'}</span>
                        </button>
                        <Link
                            to={`/product/${product.id}?enquiry=true`}
                            onClick={(e) => e.stopPropagation()}
                            className="flex-1 flex items-center justify-center space-x-1 border-2 border-primary-purple text-primary-purple hover:bg-primary-purple hover:text-white py-2 px-4 rounded-lg transition font-medium text-sm"
                        >
                            <HiQuestionMarkCircle className="w-4 h-4" />
                            <span>Enquiry</span>
                        </Link>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;

