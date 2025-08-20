import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      toast.error('Please login to add items to cart');
      navigate('/login', { state: { from: location.pathname } });
      return;
    }
    addToCart(product);
    toast.success('Added to cart! 🛒');
  };

  return (
    <div className="bg-white rounded-2xl shadow-soft overflow-hidden transform hover:scale-105 transition-all duration-500 hover:shadow-glow group hover-lift relative">
      <div className="relative overflow-hidden">
        <img 
          src={product.imageUrl} 
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      <div className="p-6 relative">
        <h3 className="text-2xl font-bold mb-3 text-gray-800 group-hover:text-purple-600 transition-colors duration-300 gradient-text">{product.name}</h3>
        <p className="text-gray-600 mb-3 line-clamp-2 text-lg leading-relaxed">{product.description}</p>
        <p className="text-2xl font-bold text-purple-600 mb-6">₹{product.price}</p>
        <div className="flex space-x-3">
          <Link 
            to={`/product/${product._id}`}
            className="flex-1 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white py-4 px-6 rounded-xl text-center font-bold transition-all duration-300 transform hover:scale-110 shadow-soft hover:shadow-glow"
          >
            👁️ View Details
          </Link>
          <button 
            onClick={handleAddToCart}
            className="flex-1 bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 hover:from-blue-600 hover:via-purple-700 hover:to-pink-600 text-white py-4 px-6 rounded-xl font-bold transition-all duration-300 transform hover:scale-110 shadow-glow"
          >
            🛒 Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;