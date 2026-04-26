import { Link } from 'react-router-dom';
import { useState } from 'react';

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Sample blog posts - In production, this would come from an API
  const blogPosts = [
    {
      id: 1,
      title: '10 Essential Art Supplies for Beginners',
      excerpt:
        'Starting your art journey? Here are the must-have supplies every beginner should own.',
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=500&fit=crop&q=80',
      category: 'Tips',
      date: '2024-12-01',
      author: 'Singhai Art\'s Team',
    },
    {
      id: 2,
      title: 'Understanding Different Paint Types',
      excerpt:
        'A comprehensive guide to acrylic, oil, and watercolor paints and when to use each.',
      image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=500&fit=crop&q=80',
      category: 'Education',
      date: '2024-11-25',
      author: 'Expert Artist',
    },
    {
      id: 3,
      title: 'Color Theory Basics for Artists',
      excerpt: 'Learn the fundamentals of color theory to improve your artwork.',
      image: 'https://images.unsplash.com/photo-1513364776144-60967b0fccf1?w=800&h=500&fit=crop&q=80',
      category: 'Education',
      date: '2024-11-20',
      author: 'Singhai Art\'s Team',
    },
    {
      id: 4,
      title: 'How to Care for Your Brushes',
      excerpt: 'Proper brush maintenance tips to extend the life of your art supplies.',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=500&fit=crop&q=80',
      category: 'Tips',
      date: '2024-11-15',
      author: 'Singhai Art\'s Team',
    },
  ];

  const categories = ['all', 'Tips', 'Education', 'News'];

  const filteredPosts =
    selectedCategory === 'all'
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  return (
    <div className="min-h-screen py-16 bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-text-primary mb-4">Blog & Articles</h1>
          <p className="text-text-secondary">Tips, tutorials, and insights for artists</p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition ${
                selectedCategory === category
                  ? 'bg-primary-pink text-white'
                  : 'bg-white text-text-secondary hover:bg-light-gray border border-gray-200'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.id}`}
              className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition group border border-gray-100"
            >
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-primary-purple font-semibold">
                    {post.category}
                  </span>
                  <span className="text-sm text-gray-500">{post.date}</span>
                </div>
                <h2 className="text-xl font-bold text-text-primary mb-2 group-hover:text-primary-pink transition">
                  {post.title}
                </h2>
                <p className="text-text-secondary mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">By {post.author}</span>
                  <span className="text-primary-pink font-semibold group-hover:text-primary-purple transition">
                    Read More →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;

