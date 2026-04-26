import { useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { getCategories, getProductsByCategory } from '../utils/data';

const Category = () => {
  const { slug } = useParams();
  const category = getCategories().find((cat) => cat.slug === slug);
  const products = getProductsByCategory(slug);

  if (!category) {
    return (
      <div className="min-h-screen py-16 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Category Not Found</h2>
          <a
            href="/shop"
            className="bg-primary-pink text-white px-6 py-2 rounded-lg hover:bg-pink-600 transition"
          >
            Back to Shop
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Header */}
        <div className="mb-12">
          <div className="bg-gradient-to-r from-primary-pink to-primary-purple rounded-lg p-12 text-white text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{category.name}</h1>
            <p className="text-xl text-pink-100">
              Explore our complete range of {category.name.toLowerCase()}
            </p>
          </div>
        </div>

        {/* Products Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg mb-4">
              No products found in this category yet.
            </p>
            <a
              href="/shop"
              className="text-primary-pink hover:text-primary-purple font-semibold"
            >
              Browse All Products →
            </a>
          </div>
        )}

        {/* Related Categories */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">Browse Other Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {getCategories()
              .filter((cat) => cat.slug !== slug)
              .slice(0, 6)
              .map((cat) => (
                <a
                  key={cat.id}
                  href={`/category/${cat.slug}`}
                  className="bg-white p-4 rounded-lg shadow-md hover:shadow-xl transition text-center group"
                >
                  <div className="w-12 h-12 mx-auto mb-2 bg-gradient-to-br from-primary-pink to-primary-purple rounded-full flex items-center justify-center text-white text-xl group-hover:scale-110 transition">
                    🎨
                  </div>
                  <h3 className="font-semibold text-sm text-gray-800 group-hover:text-primary-pink transition">
                    {cat.name}
                  </h3>
                </a>
              ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Category;

