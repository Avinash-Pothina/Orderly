import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import API from '../api/axios';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await API.get('/products');
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
      setLoading(false);
    };

    fetchProducts();
    
    // Refresh products every 30 seconds
    const interval = setInterval(fetchProducts, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 font-semibold">Loading delicious options...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 relative overflow-hidden">
      {/* Floating background elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-purple-300/20 rounded-full blur-xl"></div>
      <div className="absolute top-40 right-20 w-24 h-24 bg-blue-300/20 rounded-full blur-xl"></div>
      <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-indigo-300/20 rounded-full blur-xl"></div>
      
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-700 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div>
            <h1 className="text-6xl pb-3 md:text-7xl font-bold mb-8 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
              🍽️ Exquisite Catering
            </h1>
            <p className="text-2xl md:text-3xl mb-12 text-gray-100 max-w-4xl mx-auto leading-relaxed">
              Discover authentic flavors from traditional and rural sellers. Every dish tells a story of heritage and passion.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="glass rounded-full px-8 py-4 flex items-center space-x-3 hover-lift">
              <span className="text-3xl">✨</span>
              <span className="font-bold text-lg">Premium Quality</span>
            </div>
            <div className="glass rounded-full px-8 py-4 flex items-center space-x-3 hover-lift">
              <span className="text-3xl">🌿</span>
              <span className="font-bold text-lg">Farm Fresh</span>
            </div>
            <div className="glass rounded-full px-8 py-4 flex items-center space-x-3 hover-lift">
              <span className="text-3xl">❤️</span>
              <span className="font-bold text-lg">Made with Love</span>
            </div>
          </div>
          
          <div>
            <button 
              onClick={() => document.getElementById('signature-dishes').scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white font-bold py-4 px-12 rounded-full text-xl transition-all duration-300 transform hover:scale-110 shadow-glow"
            >
              🚀 Explore Menu
            </button>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-400/30 rounded-full blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-orange-400/30 rounded-full blur-xl"></div>
      </div>

      {/* Products Section */}
      <div id="signature-dishes" className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Signature Dishes</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Handpicked selections from the finest traditional kitchens, bringing you authentic flavors and unforgettable experiences.
          </p>
        </div>
        
        {products.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🍽️</div>
            <h3 className="text-2xl font-bold text-gray-700 mb-2">No dishes available yet</h3>
            <p className="text-gray-600">Our chefs are preparing something amazing for you!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-h-[60rem] overflow-y-scroll scrollbar-hide">
            {products.map((product) => (
              <div key={product._id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Features Section */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Why Choose Orderly?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-purple-100 to-blue-100 hover:shadow-lg transition-shadow duration-300">
              <div className="text-4xl mb-4">🚚</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Quick and reliable delivery to your doorstep</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-green-100 to-teal-100 hover:shadow-lg transition-shadow duration-300">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Fresh Ingredients</h3>
              <p className="text-gray-600">Sourced directly from local farms and markets</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-orange-100 to-red-100 hover:shadow-lg transition-shadow duration-300">
              <div className="text-4xl mb-4">👨‍🍳</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Expert Chefs</h3>
              <p className="text-gray-600">Traditional recipes from experienced cooks</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Us Section */}
      <div className="bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Contact Us</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Have questions or need assistance? We're here to help!
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-xl text-center">
                <div className="text-5xl mb-4">📧</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Email Us</h3>
                <p className="text-gray-600 mb-4">Send us an email for any inquiries</p>
                <a 
                  href="mailto:support@orderly.com" 
                  className="text-blue-600 hover:text-blue-800 font-semibold text-lg"
                >
                  support@orderly.com
                </a>
              </div>
              
              <div className="bg-white rounded-2xl p-8 shadow-xl text-center">
                <div className="text-5xl mb-4">📞</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Call Us</h3>
                <p className="text-gray-600 mb-4">Speak with our customer service team</p>
                <a 
                  href="tel:+919876543210" 
                  className="text-blue-600 hover:text-blue-800 font-semibold text-lg"
                >
                  +91 98765 43210
                </a>
              </div>
            </div>
            
            <div className="mt-12 bg-white rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Business Hours</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-center">
                <div>
                  <p className="font-semibold text-gray-800">Monday - Friday</p>
                  <p className="text-gray-600">9:00 AM - 9:00 PM</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Saturday - Sunday</p>
                  <p className="text-gray-600">10:00 AM - 8:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default Home;