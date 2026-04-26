import { Link } from 'react-router-dom';
import { HiSparkles, HiHeart, HiStar, HiCheck, HiLocationMarker, HiArrowRight } from 'react-icons/hi';
import { FaPalette, FaHandHoldingHeart, FaAward } from 'react-icons/fa';

const About = () => {
  return (
    <div className="min-h-screen py-16 bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-text-primary mb-6">About Singhai Art's</h1>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Produce and supply various Handicraft items all over the world which were very attractive
          </p>
        </div>

        {/* Brand Story */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-text-primary mb-6">Our Story</h2>
              <p className="text-text-secondary leading-relaxed mb-4">
                Singhai Art's was founded with a passion for supporting artists, students, and
                craft enthusiasts. We understand that quality art supplies are essential
                for bringing creative visions to life.
              </p>
              <p className="text-text-secondary leading-relaxed mb-4">
                Our mission is to provide access to premium art materials at affordable prices,
                ensuring that creativity knows no bounds. Whether you're a professional artist,
                a student, or someone exploring their creative side, we have everything you need.
              </p>
              <p className="text-text-secondary leading-relaxed">
                Located in Indore, we've been serving the art community with
                dedication and care, building relationships one brushstroke at a time.
              </p>
            </div>
            <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-lg h-96 flex items-center justify-center border border-pink-200">
              <FaPalette className="text-6xl text-primary-pink" />
            </div>
          </div>
        </section>

        {/* Mission & Values */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center text-text-primary mb-12">
            Our Mission & Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-sm p-6 text-center border border-gray-100">
              <div className="text-4xl mb-4 flex justify-center">
                <HiSparkles className="text-primary-pink" />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-3">Quality First</h3>
              <p className="text-text-secondary">
                We source only the best quality art supplies from trusted manufacturers.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6 text-center border border-gray-100">
              <div className="text-4xl mb-4 flex justify-center">
                <HiHeart className="text-primary-pink" />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-3">Customer Care</h3>
              <p className="text-text-secondary">
                Your satisfaction is our priority. We're here to help you find exactly what you need.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6 text-center border border-gray-100">
              <div className="text-4xl mb-4 flex justify-center">
                <HiStar className="text-primary-pink" />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-3">Supporting Artists</h3>
              <p className="text-text-secondary">
                We believe in nurturing creativity and supporting the local art community.
              </p>
            </div>
          </div>
        </section>

        {/* Why Trust Us */}
        <section className="mb-16 bg-white rounded-lg p-12 border border-gray-100">
          <h2 className="text-3xl font-bold text-center text-text-primary mb-12">
            Why Artists Trust Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-text-primary mb-3 flex items-center">
                <HiCheck className="w-6 h-6 text-primary-pink mr-2" />
                Wide Selection
              </h3>
              <p className="text-text-secondary mb-6">
                From basic supplies to professional-grade materials, we stock everything an artist needs.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-text-primary mb-3 flex items-center">
                <HiCheck className="w-6 h-6 text-primary-pink mr-2" />
                Expert Advice
              </h3>
              <p className="text-text-secondary mb-6">
                Our team understands art supplies and can guide you to the right products for your project.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-text-primary mb-3 flex items-center">
                <HiCheck className="w-6 h-6 text-primary-pink mr-2" />
                Competitive Prices
              </h3>
              <p className="text-text-secondary mb-6">
                We offer fair pricing without compromising on quality, making art accessible to everyone.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-text-primary mb-3 flex items-center">
                <HiCheck className="w-6 h-6 text-primary-pink mr-2" />
                Local Presence
              </h3>
              <p className="text-text-secondary mb-6">
                Based in Indore, we understand local needs and provide personalized service.
              </p>
            </div>
          </div>
        </section>

        {/* Store Location CTA */}
        <section className="text-center bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg p-12 border border-pink-200">
          <HiLocationMarker className="w-12 h-12 text-primary-pink mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4 text-text-primary">Visit Our Store</h2>
          <p className="text-xl mb-6 text-text-secondary">
            Experience our products in person at our Indore location
          </p>
          <Link
            to="/store-locator"
            className="inline-flex items-center space-x-2 bg-primary-pink text-white px-8 py-3 rounded-lg font-semibold hover:bg-pink-600 transition"
          >
            <span>Get Directions</span>
            <HiArrowRight className="w-5 h-5" />
          </Link>
        </section>
      </div>
    </div>
  );
};

export default About;

