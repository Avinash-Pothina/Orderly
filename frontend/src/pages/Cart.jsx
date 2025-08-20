import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import CartItem from '../components/CartItem';
import API from '../api/axios';
import toast from 'react-hot-toast';
import { debugStorage } from '../utils/debugStorage';

const Cart = () => {
  const { items, getCartTotal, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Force cart refresh when component mounts
  useEffect(() => {
    console.log('🔍 CART PAGE: Component mounted, isAuthenticated:', isAuthenticated);
    console.log('🔍 CART PAGE: Current cart items:', items);
    debugStorage();
    
    if (isAuthenticated) {
      console.log('🔍 CART PAGE: Clearing cache data');
      localStorage.removeItem('cart');
      sessionStorage.removeItem('cart');
    }
  }, [isAuthenticated, items]);

  const handleCOD = async () => {
    if (!isAuthenticated) {
      toast.error('You must log in to place an order');
      navigate('/login', { state: { from: location.pathname } });
      return;
    }
    
    try {
      const orderData = {
        products: items.map(item => ({
          product: item._id,
          quantity: item.quantity,
          price: item.price,
        })),
        totalPrice: getCartTotal(),
        paymentMethod: 'cod'
      };
      
      await API.post('/orders', orderData);
      toast.success('Order placed successfully! 🎉');
      clearCart();
      navigate('/my-orders');
    } catch (error) {
      console.error('COD Order error:', error);
      toast.error(error.response?.data?.message || 'Failed to place order. Please try again.');
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center p-8">
          <div className="text-8xl mb-6">🛒</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Your Cart is Empty</h1>
          <p className="text-xl text-gray-600 mb-8">Looks like you haven't added any delicious items yet!</p>
          <Link 
            to="/" 
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-4 px-8 rounded-full text-lg font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg inline-flex items-center space-x-2"
          >
            <span>🍽️</span>
            <span>Start Shopping</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">🛒 Your Shopping Cart</h1>
          <p className="text-gray-600">Review your selected items before checkout</p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6">
              <h2 className="text-2xl font-bold flex items-center space-x-2">
                <span>🎆</span>
                <span>Order Summary</span>
              </h2>
            </div>
            
            <div className="divide-y divide-gray-200">
              {items.map((item, index) => (
                <div key={item._id} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CartItem item={item} />
                </div>
              ))}
            </div>
            
            <div className="bg-gray-50 p-6">
              <div className="flex justify-between items-center mb-6">
                <div className="text-left">
                  <p className="text-gray-600">Total Items: {items.reduce((total, item) => total + item.quantity, 0)}</p>
                  <p className="text-3xl font-bold text-gray-800 flex items-center space-x-2">
                    <span>💰</span>
                    <span>Total: ₹{getCartTotal().toFixed(2)}</span>
                  </p>
                </div>
                <div className="text-right">
                  
                  {getCartTotal() >= 50 && (
                    <p className="text-green-600 font-semibold flex items-center justify-end space-x-1">
                      <span>✅</span>
                      <span>Free Delivery Unlocked!</span>
                    </p>
                  )}
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
                <Link 
                  to="/" 
                  className="flex-1 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white py-4 px-6 rounded-xl text-center font-semibold transition-all duration-200 transform hover:scale-105 shadow-md flex items-center justify-center space-x-2"
                >
                  <span>←</span>
                  <span>Continue Shopping</span>
                </Link>
                <button 
                  onClick={() => navigate('/delivery-address')}
                  className="flex-1 bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white py-4 px-6 rounded-xl text-center font-semibold transition-all duration-200 transform hover:scale-105 shadow-md flex items-center justify-center space-x-2"
                >
                  <span>🚀</span>
                  <span>Proceed to Checkout</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Payment Method Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-transparent bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white/90 backdrop-blur-md rounded-2xl p-8 max-w-md w-full mx-4">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              💳 Choose Payment Method
            </h3>
            
            <div className="space-y-4">
              <button 
                onClick={() => navigate('/checkout')}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white py-4 px-6 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <span>💳</span>
                <span>Pay with Stripe</span>
              </button>
              
              <button 
                onClick={handleCOD}
                className="w-full bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white py-4 px-6 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <span>💰</span>
                <span>Cash on Delivery</span>
              </button>
              
              <button 
                onClick={() => setShowPaymentModal(false)}
                className="w-full bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white py-4 px-6 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <span>❌</span>
                <span>Cancel</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;