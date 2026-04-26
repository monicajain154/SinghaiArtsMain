import { useParams, useNavigate, Link } from 'react-router-dom';

const BlogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Sample blog post - In production, this would come from an API
  const post = {
    id: parseInt(id),
    title: '10 Essential Art Supplies for Beginners',
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=1200&h=600&fit=crop&q=80',
    category: 'Tips',
    date: '2024-12-01',
    author: 'Singhai Art\'s Team',
    content: `
      <p>Starting your art journey can be overwhelming with so many supplies available. Here are the 10 essential art supplies every beginner should have:</p>
      
      <h2>1. Sketching Pencils</h2>
      <p>A good set of graphite pencils (ranging from 2H to 6B) is essential for any artist. They're versatile and perfect for learning the basics of shading and form.</p>
      
      <h2>2. Eraser</h2>
      <p>Invest in a quality eraser - both a kneaded eraser and a standard eraser. They're invaluable tools for correcting mistakes and creating highlights.</p>
      
      <h2>3. Drawing Paper</h2>
      <p>Start with a sketchbook or drawing pad. Look for paper that's at least 90gsm to prevent bleeding and tearing.</p>
      
      <h2>4. Basic Paint Set</h2>
      <p>Choose one type to start - acrylic paints are great for beginners as they're versatile, dry quickly, and easy to clean up.</p>
      
      <h2>5. Brushes</h2>
      <p>A basic set of 5-7 brushes in different sizes will cover most needs. Synthetic brushes are affordable and work well with acrylics.</p>
      
      <h2>6. Canvas or Canvas Boards</h2>
      <p>Start with canvas boards - they're more affordable than stretched canvas and perfect for practice.</p>
      
      <h2>7. Palette</h2>
      <p>A simple plastic or paper palette is all you need to mix colors. Disposable palettes are great for easy cleanup.</p>
      
      <h2>8. Water Container</h2>
      <p>If you're using water-based paints, you'll need containers for water. Old jars work perfectly!</p>
      
      <h2>9. Ruler</h2>
      <p>A basic ruler helps with measuring and creating straight lines, especially useful for architectural drawings.</p>
      
      <h2>10. Storage</h2>
      <p>Keep your supplies organized with a simple storage box or art caddy. This protects your materials and makes them easy to access.</p>
      
      <p>Remember, you don't need everything at once. Start with the basics and add supplies as you discover what you enjoy working with most!</p>
    `,
  };

  const relatedPosts = [
    {
      id: 2,
      title: 'Understanding Different Paint Types',
      image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=400&fit=crop&q=80',
      date: '2024-11-25',
    },
    {
      id: 3,
      title: 'Color Theory Basics for Artists',
      image: 'https://images.unsplash.com/photo-1513364776144-60967b0fccf1?w=600&h=400&fit=crop&q=80',
      date: '2024-11-20',
    },
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate('/blog')}
          className="text-primary-pink hover:text-primary-purple mb-6 flex items-center"
        >
          ← Back to Blog
        </button>

        <article>
          <div className="mb-6">
            <span className="text-sm text-primary-purple font-semibold">{post.category}</span>
            <span className="text-gray-400 mx-2">•</span>
            <span className="text-sm text-gray-500">{post.date}</span>
          </div>

          <h1 className="text-4xl font-bold text-gray-800 mb-6">{post.title}</h1>

          <div className="flex items-center mb-8 text-gray-600">
            <span>By {post.author}</span>
          </div>

          <img
            src={post.image}
            alt={post.title}
            className="w-full h-96 object-cover rounded-lg mb-8"
          />

          <div
            className="prose max-w-none text-gray-700 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="mt-12 pt-8 border-t">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedPosts.map((relatedPost) => (
                <Link
                  key={relatedPost.id}
                  to={`/blog/${relatedPost.id}`}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition group"
                >
                  <img
                    src={relatedPost.image}
                    alt={relatedPost.title}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-bold text-gray-800 group-hover:text-primary-pink transition mb-2">
                      {relatedPost.title}
                    </h3>
                    <p className="text-sm text-gray-500">{relatedPost.date}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

export default BlogDetail;

