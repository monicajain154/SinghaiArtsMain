// Default data - In production, this would come from an API
const defaultCategories = [
  { id: 1, name: 'Canvas & Surfaces', slug: 'canvas-surfaces' },
  { id: 2, name: 'Acrylic Colors', slug: 'acrylic-colors' },
  { id: 3, name: 'Oil Colors', slug: 'oil-colors' },
  { id: 4, name: 'Watercolors', slug: 'watercolors' },
  { id: 5, name: 'Gouache Colors', slug: 'gouache-colors' },
  { id: 6, name: 'Brushes', slug: 'brushes' },
  { id: 7, name: 'Sketching & Drawing Tools', slug: 'sketching-drawing' },
  { id: 8, name: 'Pencils & Charcoal', slug: 'pencils-charcoal' },
  { id: 9, name: 'Pastels', slug: 'pastels' },
  { id: 10, name: 'Paper & Pads', slug: 'paper-pads' },
  { id: 11, name: 'Art Boards', slug: 'art-boards' },
  { id: 12, name: 'Easels', slug: 'easels' },
  { id: 13, name: 'Palettes & Painting Tools', slug: 'palettes-tools' },
  { id: 14, name: 'Kids Art & Craft', slug: 'kids-art-craft' },
  { id: 15, name: 'DIY Crafting Materials', slug: 'diy-crafting' },
  { id: 16, name: 'Resin Art Supplies', slug: 'resin-art' },
  { id: 17, name: 'Clay & Sculpture Tools', slug: 'clay-sculpture' },
  { id: 18, name: 'Art Kits & Gift Sets', slug: 'art-kits-gifts' },
  { id: 19, name: 'Stationery Essentials', slug: 'stationery' },
  { id: 20, name: 'Notebooks & Journals', slug: 'notebooks-journals' },
  { id: 21, name: 'Artist Accessories', slug: 'artist-accessories' },
];

const defaultProducts = [
  {
    id: 1,
    name: 'Premium Canvas Board Set - 10 Pieces',
    category: 'Canvas & Surfaces',
    price: 450,
    originalPrice: 600,
    discount: 25,
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=800&fit=crop&q=80',
    description: 'High-quality canvas boards perfect for acrylic and oil painting.',
    quantity: 50,
    isNew: true,
    inStock: true,
  },
  {
    id: 2,
    name: 'Acrylic Paint Set - 24 Colors',
    category: 'Acrylic Colors',
    price: 850,
    originalPrice: 1200,
    discount: 29,
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=800&fit=crop&q=80',
    description: 'Vibrant acrylic colors with excellent coverage and durability.',
    quantity: 30,
    isNew: false,
    inStock: true,
  },
  {
    id: 3,
    name: 'Watercolor Paint Set - 36 Colors',
    category: 'Watercolors',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0fccf1?w=800&h=800&fit=crop&q=80',
    description: 'Professional-grade watercolor paints with rich pigmentation.',
    quantity: 15,
    isNew: true,
    inStock: true,
  },
  {
    id: 4,
    name: 'Artist Brush Set - 12 Pieces',
    category: 'Brushes',
    price: 350,
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=800&fit=crop&q=80',
    description: 'Premium synthetic brushes suitable for all paint types.',
    quantity: 25,
    isNew: false,
    inStock: true,
  },
  {
    id: 5,
    name: 'Sketching Pencil Set - 12B to 2H',
    category: 'Pencils & Charcoal',
    price: 250,
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=800&fit=crop&q=80',
    description: 'Complete range of graphite pencils for detailed sketching.',
    quantity: 60,
    isNew: false,
    inStock: true,
  },
  {
    id: 6,
    name: 'Oil Paint Set - 18 Colors',
    category: 'Oil Colors',
    price: 1800,
    originalPrice: 2400,
    discount: 25,
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=800&fit=crop&q=80',
    description: 'Professional oil paints with rich, vibrant colors.',
    quantity: 20,
    isNew: true,
    inStock: true,
  },
];

// Load data from localStorage or use defaults
const loadFromStorage = (key, defaultValue) => {
  if (typeof window === 'undefined') {
    return defaultValue;
  }
  try {
    const saved = window.localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultValue;
  } catch {
    return defaultValue;
  }
};

// Export functions that load data lazily
export const getCategories = () => loadFromStorage('categories', defaultCategories);
export const getProducts = () => loadFromStorage('products', defaultProducts);

// For backward compatibility, export as constants (but they're actually getters)
export const categories = defaultCategories;
export const sampleProducts = defaultProducts;

export const getProductById = (id) => {
  const products = getProducts();
  return products.find((product) => product.id === parseInt(id));
};

export const getProductsByCategory = (categorySlug) => {
  const products = getProducts();
  const cats = getCategories();
  if (!categorySlug) return products;
  const category = cats.find((cat) => cat.slug === categorySlug);
  if (!category) return [];
  return products.filter((product) => product.category === category.name);
};
