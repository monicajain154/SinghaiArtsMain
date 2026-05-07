import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { getProducts, getCategories } from '../utils/data';
import useSpeechRecognition from '../hooks/useSpeechRecognition';
import { HiMicrophone } from 'react-icons/hi';
import { MdMicOff } from 'react-icons/md';

const Shop = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [sortBy, setSortBy] = useState('newest');
    const [priceRange, setPriceRange] = useState([0, 5000]);
    const [products, setProducts] = useState([]);

    // Speech Recognition Hook
    const {
        isListening,
        transcript,
        error: speechError,
        startListening,
        stopListening,
        isSupported: isSpeechSupported,
    } = useSpeechRecognition();

    // Handle URL search parameter
    useEffect(() => {
        const urlSearch = searchParams.get('search');
        if (urlSearch) {
            setSearchTerm(urlSearch);
        }
    }, [searchParams]);

    // Load products
    useEffect(() => {
        const loadProducts = async () => {
            try {
                const res = await fetch('/api/products');
                const data = await res.json();
                setProducts(data);
            } catch (error) {
                console.error('Error loading products:', error);
                // fallback to localStorage
                setProducts(getProducts());
            }
        };
        loadProducts();
    }, []);

    // Update search term when transcript changes
    useEffect(() => {
        if (transcript) {
            setSearchTerm(transcript.trim());
        }
    }, [transcript]);

    // Auto-stop listening after 3 seconds of silence (optional)
    useEffect(() => {
        if (isListening && transcript) {
            const timer = setTimeout(() => {
                stopListening();
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [transcript, isListening, stopListening]);

    const filteredProducts = useMemo(() => {
let filtered = [...products];

        // Search filter
        if (searchTerm) {
            filtered = filtered.filter(
                (product) =>
                    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    product.category.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Category filter
        if (selectedCategory) {
            const category = getCategories().find((cat) => cat.slug === selectedCategory);
            if (category) {
                filtered = filtered.filter((product) => product.category === category.name);
            }
        }

        // Price filter
        filtered = filtered.filter(
            (product) => product.price >= priceRange[0] && product.price <= priceRange[1]
        );

        // Sort
        switch (sortBy) {
            case 'price-low':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'newest':
                filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
                break;
            default:
                break;
        }

        return filtered;
    }, [searchTerm, selectedCategory, sortBy, priceRange, products]);

    return (
        <div className="min-h-screen py-8 bg-light-bg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-text-primary mb-4">Shop All Products</h1>
                    <p className="text-text-secondary">Discover our complete range of art supplies</p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar Filters */}
                    <aside className="lg:w-64 flex-shrink-0">
                        <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24 border border-gray-100">
                            <h2 className="text-xl font-bold mb-4 text-text-primary">Filters</h2>

                            {/* Search */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-text-primary mb-2">
                                    Search
                                </label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        placeholder="Search products..."
                                        className="w-full px-4 py-2 pr-12 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-pink focus:border-transparent bg-white"
                                    />
                                    {isSpeechSupported && (
                                        <button
                                            type="button"
                                            onClick={isListening ? stopListening : startListening}
                                            className={`absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg transition ${isListening
                                                ? 'bg-red-500 text-white animate-pulse'
                                                : 'bg-light-gray text-text-secondary hover:bg-primary-pink hover:text-white'
                                                }`}
                                            title={isListening ? 'Stop listening' : 'Start voice search'}
                                        >
                                            {isListening ? (
                                                <MdMicOff className="w-5 h-5" />
                                            ) : (
                                                <HiMicrophone className="w-5 h-5" />
                                            )}
                                        </button>
                                    )}
                                </div>
                                {isListening && (
                                    <p className="mt-2 text-sm text-primary-pink flex items-center">
                                        <span className="animate-pulse mr-2">🎤</span>
                                        Listening... Say your search term
                                    </p>
                                )}
                                {speechError && (
                                    <p className="mt-2 text-sm text-red-500">{speechError}</p>
                                )}
                                {transcript && !isListening && (
                                    <p className="mt-2 text-sm text-text-secondary">
                                        You said: <span className="font-medium">{transcript}</span>
                                    </p>
                                )}
                            </div>

                            {/* Category Filter */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-text-primary mb-2">
                                    Category
                                </label>
                                <select
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-pink focus:border-transparent bg-white"
                                >
                                    <option value="">All Categories</option>
                                    {getCategories().map((category) => (
                                        <option key={category.id} value={category.slug}>
                                            {category.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Price Range */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-text-primary mb-2">
                                    Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}
                                </label>
                                <div className="flex gap-2">
                                    <input
                                        type="number"
                                        value={priceRange[0]}
                                        onChange={(e) =>
                                            setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])
                                        }
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-white"
                                        placeholder="Min"
                                    />
                                    <input
                                        type="number"
                                        value={priceRange[1]}
                                        onChange={(e) =>
                                            setPriceRange([priceRange[0], parseInt(e.target.value) || 5000])
                                        }
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-white"
                                        placeholder="Max"
                                    />
                                </div>
                            </div>

                            {/* Clear Filters */}
                            <button
                                onClick={() => {
                                    setSearchTerm('');
                                    setSelectedCategory('');
                                    setPriceRange([0, 5000]);
                                }}
                                className="w-full text-primary-purple hover:text-primary-pink font-medium"
                            >
                                Clear All Filters
                            </button>
                        </div>
                    </aside>

                    {/* Products Grid */}
                    <main className="flex-1">
                        {/* Sort Bar */}
                        <div className="flex justify-between items-center mb-6">
                            <p className="text-text-secondary">
                                Showing {filteredProducts.length} products
                            </p>
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-pink focus:border-transparent bg-white"
                            >
                                <option value="newest">Newest First</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                            </select>
                        </div>

                        {/* Products */}
                        {filteredProducts.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <p className="text-text-secondary text-lg">No products found matching your criteria.</p>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default Shop;

