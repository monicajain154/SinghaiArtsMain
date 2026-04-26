import { Link } from 'react-router-dom';

const Workshops = () => {
  // Sample workshops data - In production, this would come from an API
  const workshops = [
    {
      id: 1,
      title: 'Acrylic Painting Workshop',
      date: '2024-12-15',
      time: '10:00 AM - 2:00 PM',
      instructor: 'Expert Artist',
      price: 1500,
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=600&fit=crop&q=80',
      category: 'Painting',
      description: 'Learn the basics of acrylic painting techniques.',
      isUpcoming: true,
    },
    {
      id: 2,
      title: 'Watercolor Basics',
      date: '2024-12-20',
      time: '3:00 PM - 6:00 PM',
      instructor: 'Professional Artist',
      price: 1200,
      image: 'https://images.unsplash.com/photo-1513364776144-60967b0fccf1?w=800&h=600&fit=crop&q=80',
      category: 'Painting',
      description: 'Master watercolor techniques for beginners.',
      isUpcoming: true,
    },
    {
      id: 3,
      title: 'Kids Art & Craft',
      date: '2024-12-22',
      time: '11:00 AM - 1:00 PM',
      instructor: 'Kids Art Specialist',
      price: 800,
      image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=600&fit=crop&q=80',
      category: 'Kids',
      description: 'Fun and creative art activities for children.',
      isUpcoming: true,
    },
  ];

  const pastWorkshops = [
    {
      id: 4,
      title: 'Oil Painting Masterclass',
      date: '2024-11-10',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop&q=80',
      category: 'Painting',
    },
    {
      id: 5,
      title: 'Sketching Fundamentals',
      date: '2024-11-05',
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=600&fit=crop&q=80',
      category: 'Drawing',
    },
  ];

  return (
    <div className="min-h-screen py-16 bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-text-primary mb-4">Workshops & Events</h1>
          <p className="text-text-secondary">
            Join our workshops to enhance your artistic skills
          </p>
        </div>

        {/* Upcoming Workshops */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-text-primary mb-8">Upcoming Workshops</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {workshops.map((workshop) => (
              <div
                key={workshop.id}
                className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition border border-gray-100"
              >
                <img
                  src={workshop.image}
                  alt={workshop.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <span className="text-sm text-primary-purple font-semibold">
                    {workshop.category}
                  </span>
                  <h3 className="text-xl font-bold text-text-primary mt-2 mb-2">
                    {workshop.title}
                  </h3>
                  <p className="text-text-secondary mb-4">{workshop.description}</p>
                  <div className="space-y-2 mb-4 text-sm text-text-secondary">
                    <p>
                      <strong>Date:</strong> {workshop.date}
                    </p>
                    <p>
                      <strong>Time:</strong> {workshop.time}
                    </p>
                    <p>
                      <strong>Instructor:</strong> {workshop.instructor}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary-purple">
                      ₹{workshop.price}
                    </span>
                    <Link
                      to={`/workshop/${workshop.id}`}
                      className="bg-primary-pink hover:bg-pink-600 text-white px-6 py-2 rounded-lg font-semibold transition"
                    >
                      Register
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Past Events Gallery */}
        <section>
          <h2 className="text-3xl font-bold text-text-primary mb-8">Past Events</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {pastWorkshops.map((workshop) => (
              <div
                key={workshop.id}
                className="relative group cursor-pointer overflow-hidden rounded-lg"
              >
                <img
                  src={workshop.image}
                  alt={workshop.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition flex items-center justify-center">
                  <div className="text-white opacity-0 group-hover:opacity-100 transition text-center">
                    <p className="font-semibold">{workshop.title}</p>
                    <p className="text-sm">{workshop.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Workshops;

