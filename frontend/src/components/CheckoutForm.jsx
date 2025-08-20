import { useState } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import toast from 'react-hot-toast';

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const { items, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const cardElementOptions = {
    style: {
      base: {
        fontSize: '16px',
        color: '#424770',
        '::placeholder': {
          color: '#aab7c4',
        },
        fontFamily: 'system-ui, -apple-system, sans-serif',
      },
      invalid: {
        color: '#9e2146',
      },
    },
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    if (!stripe || !elements) {
      toast.error('Stripe is not loaded yet. Please try again.');
      setLoading(false);
      return;
    }

    console.log('Stripe payment form submitted');

    try {
      const total = getCartTotal();
      
      // Validate card element
      const cardElement = elements.getElement(CardElement);
      if (!cardElement) {
        toast.error('Card information is required');
        setLoading(false);
        return;
      }

      // Create payment intent
      const { data } = await API.post('/payment/create-payment-intent', {
        amount: total,
      });

      console.log('Payment Intent created:', data.clientSecret);

      // Confirm payment with card details
      const result = await stripe.confirmCardPayment(data.clientSecret, {
        payment_method: {
          card: cardElement,
          billing_details: {
            name: user.name,
            email: user.email,
          },
        },
      });

      console.log('Payment result:', result);

      if (result.error) {
        console.error('Payment failed:', result.error);
        toast.error(`Payment failed: ${result.error.message}`, {
          icon: '❌',
          style: {
            borderRadius: '10px',
            background: '#333',
            color: '#fff',
          },
        });
      } else if (result.paymentIntent && result.paymentIntent.status === 'succeeded') {
        console.log('Payment succeeded:', result.paymentIntent);
        // Create order
        const savedAddress = sessionStorage.getItem('deliveryAddress');
        const deliveryAddress = savedAddress ? JSON.parse(savedAddress) : null;
        
        const orderData = {
          products: items.map(item => ({
            product: item._id,
            quantity: item.quantity,
            price: item.price,
          })),
          totalPrice: total,
          deliveryAddress: deliveryAddress,
          paymentId: result.paymentIntent.id,
        };

        await API.post('/orders', orderData);
        
        // Clear all frontend storage
        localStorage.removeItem('cart');
        sessionStorage.removeItem('cart');
        
        // Clear frontend state
        clearCart();
        
        toast.success('Order placed successfully! 🎉', {
          icon: '✅',
          duration: 4000,
          style: {
            borderRadius: '10px',
            background: '#333',
            color: '#fff',
          },
        });
        navigate('/my-orders');
      } else {
        toast.error('Payment was not completed successfully');
      }
    } catch (error) {
      console.error('Payment error:', error);
      toast.error(`Payment failed: ${error.message}`, {
        icon: '❌',
        style: {
          borderRadius: '10px',
          background: '#333',
          color: '#fff',
        },
      });
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="p-4 border-2 border-gray-200 rounded-xl focus-within:border-purple-500 transition-colors duration-200">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          💳 Card Information
        </label>
        <CardElement options={cardElementOptions} />
      </div>
      
      <div className="bg-gray-50 p-4 rounded-xl">
        <h3 className="font-semibold text-gray-800 mb-2 flex items-center space-x-2">
          <span>📝</span>
          <span>Billing Information</span>
        </h3>
        <div className="text-sm text-gray-600 space-y-1">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>
      </div>
      
      <button
        type="submit"
        disabled={!stripe || loading}
        className="w-full bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
      >
        {loading ? (
          <div className="flex items-center justify-center space-x-2">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            <span>Processing Payment...</span>
          </div>
        ) : (
          <span className="flex items-center justify-center space-x-2">
            <span>🚀</span>
            <span>Complete Order - ₹{getCartTotal().toFixed(2)}</span>
          </span>
        )}
      </button>
      
      <button
        type="button"
        onClick={() => navigate('/cart')}
        className="w-full bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
      >
        <span className="flex items-center justify-center space-x-2">
          <span>❌</span>
          <span>Cancel</span>
        </span>
      </button>
      
      <div className="text-center text-sm text-gray-500">
        <p className="flex items-center justify-center space-x-1">
          <span>🔒</span>
          <span>Powered by Stripe - Your payment is secure</span>
        </p>
      </div>
    </form>
  );
};

export default CheckoutForm;