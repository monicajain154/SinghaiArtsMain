import { useState } from 'react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedTag, setSelectedTag] = useState('all');

  // Sample gallery images - In production, these would come from an API
  const galleryImages = [
    { id: 1, src: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=800&fit=crop&q=80', tag: 'artwork' },
    { id: 2, src: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=800&fit=crop&q=80', tag: 'workshop' },
    { id: 3, src: 'https://images.unsplash.com/photo-1513364776144-60967b0fccf1?w=800&h=800&fit=crop&q=80', tag: 'store' },
    { id: 4, src: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&q=80', tag: 'artwork' },
    { id: 5, src: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=800&fit=crop&q=80', tag: 'workshop' },
    { id: 6, src: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=800&fit=crop&q=80', tag: 'artwork' },
    { id: 7, src: 'https://images.unsplash.com/photo-1513364776144-60967b0fccf1?w=800&h=800&fit=crop&q=80', tag: 'store' },
    { id: 8, src: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&q=80', tag: 'artwork' },
    { id: 9, src: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=800&fit=crop&q=80', tag: 'artwork' },
    { id: 10, src: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=800&fit=crop&q=80', tag: 'workshop' },
    { id: 11, src: 'https://images.unsplash.com/photo-1513364776144-60967b0fccf1?w=800&h=800&fit=crop&q=80', tag: 'artwork' },
    { id: 12, src: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop&q=80', tag: 'store' },
  ];

  const tags = ['all', 'artwork', 'workshop', 'store'];

  const filteredImages =
    selectedTag === 'all'
      ? galleryImages
      : galleryImages.filter((img) => img.tag === selectedTag);

  return (
    <div className="min-h-screen py-16 bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-text-primary mb-4">Gallery</h1>
          <p className="text-text-secondary">Explore our artworks, workshops, and store</p>
        </div>

        {/* Filter Tags */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-6 py-2 rounded-full font-medium transition ${
                selectedTag === tag
                  ? 'bg-primary-pink text-white'
                  : 'bg-white text-text-secondary hover:bg-light-gray border border-gray-200'
              }`}
            >
              {tag.charAt(0).toUpperCase() + tag.slice(1)}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              onClick={() => setSelectedImage(image)}
              className="cursor-pointer group relative overflow-hidden rounded-lg shadow-sm hover:shadow-md transition border border-gray-100 bg-white"
            >
              <img
                src={image.src}
                alt={`Gallery ${image.id}`}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition"></div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="max-w-4xl w-full relative">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 text-white text-3xl hover:text-gray-300"
              >
                ×
              </button>
              <img
                src={selectedImage.src}
                alt="Gallery"
                className="w-full rounded-lg"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;

