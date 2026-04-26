import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { HiShoppingCart, HiTrash, HiMinus, HiPlus, HiArrowRight } from 'react-icons/hi';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart();

    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen py-16 bg-light-bg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <HiShoppingCart className="w-24 h-24 text-text-secondary mx-auto mb-4" />
                    <h1 className="text-4xl font-bold text-text-primary mb-4">Your Cart is Empty</h1>
                    <p className="text-text-secondary mb-8">Add some products to get started!</p>
                    <Link
                        to="/shop"
                        className="inline-flex items-center space-x-2 bg-primary-pink hover:bg-pink-600 text-white px-8 py-3 rounded-lg font-semibold transition"
                    >
                        <span>Continue Shopping</span>
                        <HiArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-8 bg-light-bg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold text-text-primary mb-8">Shopping Cart</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
                            {cartItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex flex-col sm:flex-row gap-4 pb-6 mb-6 border-b border-gray-100 last:border-0"
                                >
                                    <img
                                        src={item.image || 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=400&fit=crop&q=80'}
                                        alt={item.name}
                                        className="w-full sm:w-24 h-24 object-cover rounded-lg bg-light-gray"
                                    />
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-text-primary mb-2">{item.name}</h3>
                                        <p className="text-sm text-text-secondary mb-2">{item.category}</p>
                                        <p className="text-lg font-bold text-primary-purple">₹{item.price}</p>
                                    </div>
                                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="w-8 h-8 border border-gray-200 rounded hover:bg-light-gray transition flex items-center justify-center"
                                            >
                                                <HiMinus className="w-4 h-4" />
                                            </button>
                                            <span className="w-12 text-center font-semibold text-text-primary">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="w-8 h-8 border border-gray-200 rounded hover:bg-light-gray transition flex items-center justify-center"
                                            >
                                                <HiPlus className="w-4 h-4" />
                                            </button>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-text-primary">
                                                ₹{item.price * item.quantity}
                                            </p>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="flex items-center space-x-1 text-red-500 hover:text-red-700 text-sm font-medium transition"
                                        >
                                            <HiTrash className="w-4 h-4" />
                                            <span>Remove</span>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24 border border-gray-100">
                            <h2 className="text-2xl font-bold text-text-primary mb-6">Order Summary</h2>

                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between text-text-secondary">
                                    <span>Subtotal</span>
                                    <span>₹{getCartTotal()}</span>
                                </div>
                                <div className="flex justify-between text-text-secondary">
                                    <span>Delivery</span>
                                    <span className="text-green-600">Free</span>
                                </div>
                                <div className="border-t border-gray-100 pt-4">
                                    <div className="flex justify-between text-xl font-bold text-text-primary">
                                        <span>Total</span>
                                        <span>₹{getCartTotal()}</span>
                                    </div>
                                </div>
                            </div>

                            <p className="text-sm text-text-secondary mb-6">
                                * Payment on delivery (COD) or store pickup available
                            </p>

                            <Link
                                to="/checkout"
                                className="flex items-center justify-center space-x-2 w-full bg-primary-pink hover:bg-pink-600 text-white text-center py-3 px-6 rounded-lg font-semibold transition mb-4"
                            >
                                <span>Proceed to Checkout</span>
                                <HiArrowRight className="w-5 h-5" />
                            </Link>

                            <Link
                                to="/shop"
                                className="block w-full border-2 border-primary-purple text-primary-purple hover:bg-primary-purple hover:text-white text-center py-3 px-6 rounded-lg font-semibold transition"
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;

