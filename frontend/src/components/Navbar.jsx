import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { items } = useCart();

  const cartItemsCount = Array.isArray(items) ? items.reduce((total, item) => total + item.quantity, 0) : 0;

  return (
    <nav className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-700 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent hover:scale-105 transition-transform duration-200">
            🍽️ Orderly
          </Link>
          
          <div className="flex items-center space-x-6">
            {isAuthenticated ? (
              <>
                <span className="text-gray-200 hidden md:block">Welcome, <span className="font-semibold text-yellow-300">{user.name}</span></span>
                <Link to="/cart" className="relative hover:text-yellow-300 transition-colors duration-200 flex items-center space-x-1">
                  <span>🛒</span>
                  <span>Cart</span>
                  {cartItemsCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {cartItemsCount}
                    </span>
                  )}
                </Link>
                <Link to="/my-orders" className="hover:text-yellow-300 transition-colors duration-200 flex items-center space-x-1">
                  <span>📋</span>
                  <span className="hidden md:block">My Orders</span>
                </Link>
                <Link to="/profile" className="hover:text-yellow-300 transition-colors duration-200 flex items-center space-x-1">
                  <span>👤</span>
                  <span className="hidden md:block">Profile</span>
                </Link>
                {user.role === 'admin' && (
                  <a href="http://localhost:3001" className="hover:text-yellow-300 transition-colors duration-200 flex items-center space-x-1">
                    <span>⚙️</span>
                    <span className="hidden md:block">Admin</span>
                  </a>
                )}
                <button 
                  onClick={logout} 
                  className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 px-4 py-2 rounded-full transition-all duration-200 transform hover:scale-105 shadow-md"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-yellow-300 transition-colors duration-200 px-4 py-2 rounded-full hover:bg-white/10">
                  Login
                </Link>
                <Link to="/register" className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 px-4 py-2 rounded-full transition-all duration-200 transform hover:scale-105 shadow-md">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;