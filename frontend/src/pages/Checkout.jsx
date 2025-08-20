

import { useState, useEffect } from 'react';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import CheckoutForm from '../components/CheckoutForm';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import toast from 'react-hot-toast';

console.log('Stripe key:', import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const Checkout = () => {
  const { items, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('stripe');
  const [loading, setLoading] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState(null);

  useEffect(() => {
    const savedAddress = sessionStorage.getItem('deliveryAddress');
    if (savedAddress) {
      setDeliveryAddress(JSON.parse(savedAddress));
    } else {
      navigate('/delivery-address');
    }
  }, [navigate]);

  const handleCodOrder = async () => {
    setLoading(true);
    try {
      const orderData = {
        products: items.map(item => ({
          product: item._id,
          quantity: item.quantity,
          price: item.price,
        })),
        totalPrice: getCartTotal(),
        deliveryAddress: deliveryAddress,
        paymentId: 'cod_payment',
        paymentMethod: 'cod',
      };

      await API.post('/orders', orderData);
      
      // Clear all frontend storage
      localStorage.removeItem('cart');
      sessionStorage.removeItem('cart');
      
      // Clear frontend state
      clearCart();
      
      toast.success('Order placed successfully! 🎉');
      navigate('/my-orders');
    } catch (error) {
      toast.error('Failed to place order. Please try again.');
    }
    setLoading(false);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center p-8">
          <div className="text-8xl mb-6">🚫</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">No Items to Checkout</h1>
          <p className="text-xl text-gray-600">Your cart is empty. Add some items first!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">🚀 Secure Checkout</h1>
          <p className="text-gray-600">Complete your order with confidence</p>
        </div>
        
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <div className="bg-white rounded-2xl shadow-xl p-6 h-fit">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4 -m-6 mb-6 rounded-t-2xl">
              <h2 className="text-2xl font-bold flex items-center space-x-2">
                <span>📋</span>
                <span>Order Summary</span>
              </h2>
            </div>
            
            <div className="space-y-4">
              {items.map((item, index) => (
                <div key={item._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="flex items-center space-x-3">
                    <img 
                      src={item.imageUrl} 
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded-lg"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-800">{item.name}</h3>
                      <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-bold text-purple-600">₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            
            <div className="border-t pt-4 mt-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">₹{getCartTotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Delivery</span>
                <span className="font-semibold text-green-600">Free</span>
              </div>
              <div className="flex justify-between items-center text-xl font-bold text-gray-800 pt-2 border-t">
                <span>Total</span>
                <span className="text-purple-600">₹{getCartTotal().toFixed(2)}</span>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-green-50 rounded-xl border border-green-200">
              <div className="flex items-center space-x-2 text-green-700">
                <span>🔒</span>
                <span className="font-semibold">Secure Payment</span>
              </div>
              <p className="text-sm text-green-600 mt-1">Your payment information is encrypted and secure</p>
            </div>
          </div>

          {/* Payment Form */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="bg-gradient-to-r from-green-500 to-teal-600 text-white p-4 -m-6 mb-6 rounded-t-2xl">
              <h2 className="text-2xl font-bold flex items-center space-x-2">
                <span>💳</span>
                <span>Payment Method</span>
              </h2>
            </div>
            
            {/* Payment Method Selection */}
            <div className="mb-6">
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setPaymentMethod('stripe')}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                    paymentMethod === 'stripe'
                      ? 'border-purple-500 bg-purple-50 text-purple-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-2xl mb-2">💳</div>
                  <div className="font-semibold">Card Payment</div>
                  <div className="text-sm text-gray-500">Visa, Mastercard, etc.</div>
                </button>
                
                <button
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                    paymentMethod === 'cod'
                      ? 'border-green-500 bg-green-50 text-green-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-2xl mb-2">💰</div>
                  <div className="font-semibold">Cash on Delivery</div>
                  <div className="text-sm text-gray-500">Pay when delivered</div>
                </button>
              </div>
            </div>
            
            {/* Payment Form */}
            {paymentMethod === 'stripe' ? (
              <div>
                <div className="mb-4 p-4 bg-blue-50 rounded-xl border border-blue-200">
                  <div className="flex items-center space-x-2 text-blue-700">
                    <span>💳</span>
                    <span className="font-semibold">Stripe Payment</span>
                  </div>
                  <p className="text-sm text-blue-600 mt-1">
                    Enter your card details below to complete the payment.
                  </p>
                </div>
                <Elements stripe={stripePromise}>
                  <CheckoutForm />
                </Elements>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="bg-green-50 p-4 rounded-xl border border-green-200">
                  <div className="flex items-center space-x-2 text-green-700">
                    <span>💰</span>
                    <span className="font-semibold">Cash on Delivery</span>
                  </div>
                  <p className="text-sm text-green-600 mt-1">
                    Pay ₹{getCartTotal().toFixed(2)} when your order is delivered to your doorstep.
                  </p>
                </div>
                
                <button
                  onClick={handleCodOrder}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
                >
                  {loading ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Placing Order...</span>
                    </div>
                  ) : (
                    <span className="flex items-center justify-center space-x-2">
                      <span>🚚</span>
                      <span>Place Order - ₹{getCartTotal().toFixed(2)}</span>
                    </span>
                  )}
                </button>
              </div>
            )}
            
            <div className="mt-6 flex items-center justify-center space-x-4 text-gray-500">
              <span className="text-2xl">💳</span>
              <span className="text-2xl">💰</span>
              <span className="text-2xl">🔒</span>
              <span className="text-sm">Secure payment options</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;