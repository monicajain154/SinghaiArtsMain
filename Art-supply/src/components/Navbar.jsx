import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useState } from 'react';
import { HiMenu, HiX, HiShoppingCart, HiHome, HiShoppingBag, HiPhotograph, HiAcademicCap, HiBookOpen, HiInformationCircle, HiMail } from 'react-icons/hi';

const Navbar = () => {
    const { getCartItemsCount } = useCart();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const cartCount = getCartItemsCount();

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                        <div className="text-2xl font-bold bg-gradient-to-r from-primary-pink to-primary-purple bg-clip-text text-transparent">
                            Singhai Art's
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-6">
                        <Link to="/" className="flex items-center space-x-1 text-text-secondary hover:text-primary-pink transition">
                            <HiHome className="w-5 h-5" />
                            <span>Home</span>
                        </Link>
                        <Link to="/shop" className="flex items-center space-x-1 text-text-secondary hover:text-primary-pink transition">
                            <HiShoppingBag className="w-5 h-5" />
                            <span>Shop</span>
                        </Link>
                        <Link to="/gallery" className="flex items-center space-x-1 text-text-secondary hover:text-primary-pink transition">
                            <HiPhotograph className="w-5 h-5" />
                            <span>Gallery</span>
                        </Link>
                        <Link to="/workshops" className="flex items-center space-x-1 text-text-secondary hover:text-primary-pink transition">
                            <HiAcademicCap className="w-5 h-5" />
                            <span>Workshops</span>
                        </Link>
                        <Link to="/blog" className="flex items-center space-x-1 text-text-secondary hover:text-primary-pink transition">
                            <HiBookOpen className="w-5 h-5" />
                            <span>Blog</span>
                        </Link>
                        <Link to="/about" className="flex items-center space-x-1 text-text-secondary hover:text-primary-pink transition">
                            <HiInformationCircle className="w-5 h-5" />
                            <span>About</span>
                        </Link>
                        <Link to="/contact" className="flex items-center space-x-1 text-text-secondary hover:text-primary-pink transition">
                            <HiMail className="w-5 h-5" />
                            <span>Contact</span>
                        </Link>
                        <Link
                            to="/cart"
                            className="relative flex items-center space-x-1 text-text-secondary hover:text-primary-pink transition"
                        >
                            <HiShoppingCart className="w-5 h-5" />
                            <span>Cart</span>
                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-primary-pink text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-text-secondary"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <HiX className="h-6 w-6" /> : <HiMenu className="h-6 w-6" />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden py-4 space-y-2 border-t border-gray-100">
                        <Link
                            to="/"
                            className="flex items-center space-x-2 px-4 py-2 text-text-secondary hover:bg-light-gray rounded transition"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <HiHome className="w-5 h-5" />
                            <span>Home</span>
                        </Link>
                        <Link
                            to="/shop"
                            className="flex items-center space-x-2 px-4 py-2 text-text-secondary hover:bg-light-gray rounded transition"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <HiShoppingBag className="w-5 h-5" />
                            <span>Shop</span>
                        </Link>
                        <Link
                            to="/gallery"
                            className="flex items-center space-x-2 px-4 py-2 text-text-secondary hover:bg-light-gray rounded transition"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <HiPhotograph className="w-5 h-5" />
                            <span>Gallery</span>
                        </Link>
                        <Link
                            to="/workshops"
                            className="flex items-center space-x-2 px-4 py-2 text-text-secondary hover:bg-light-gray rounded transition"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <HiAcademicCap className="w-5 h-5" />
                            <span>Workshops</span>
                        </Link>
                        <Link
                            to="/blog"
                            className="flex items-center space-x-2 px-4 py-2 text-text-secondary hover:bg-light-gray rounded transition"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <HiBookOpen className="w-5 h-5" />
                            <span>Blog</span>
                        </Link>
                        <Link
                            to="/about"
                            className="flex items-center space-x-2 px-4 py-2 text-text-secondary hover:bg-light-gray rounded transition"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <HiInformationCircle className="w-5 h-5" />
                            <span>About</span>
                        </Link>
                        <Link
                            to="/contact"
                            className="flex items-center space-x-2 px-4 py-2 text-text-secondary hover:bg-light-gray rounded transition"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <HiMail className="w-5 h-5" />
                            <span>Contact</span>
                        </Link>
                        <Link
                            to="/cart"
                            className="flex items-center space-x-2 px-4 py-2 text-text-secondary hover:bg-light-gray rounded relative transition"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <HiShoppingCart className="w-5 h-5" />
                            <span>Cart</span>
                            {cartCount > 0 && (
                                <span className="ml-2 bg-primary-pink text-white text-xs rounded-full px-2 py-1">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;

