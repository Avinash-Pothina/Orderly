

import { createContext, useContext, useReducer, useEffect } from 'react';
import { useAuth } from './AuthContext';
import API from '../api/axios';
import toast from 'react-hot-toast';

const CartContext = createContext();

const cartReducer = (state, action) => {
  console.log('🔍 CART REDUCER:', action.type, action.payload);
  switch (action.type) {
    case 'ADD_TO_CART':
      const existingItem = state.items?.find(item => item._id === action.payload._id);
      if (existingItem) {
        return {
          ...state,
          items: (state.items || []).map(item =>
            item._id === action.payload._id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return {
        ...state,
        items: [...(state.items || []), { ...action.payload, quantity: 1 }],
      };
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        items: (state.items || []).filter(item => item._id !== action.payload),
      };
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: (state.items || []).map(item =>
          item._id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };
    case 'CLEAR_CART':
      localStorage.removeItem('cart');
      sessionStorage.removeItem('cart');
      return {
        ...state,
        items: [],
      };
    case 'LOAD_CART':
      return {
        ...state,
        items: Array.isArray(action.payload) ? action.payload : [],
      };
    default:
      return state;
  }
};

const CartProviderInner = ({ children }) => {
  const { isAuthenticated, user } = useAuth();
  
  // Lazy initialization from localStorage
  const initializeCart = () => {
    try {
      const savedCart = localStorage.getItem('cart');
      return savedCart ? JSON.parse(savedCart) : { items: [] };
    } catch (error) {
      console.error('Error loading cart from localStorage:', error);
      return { items: [] };
    }
  };
  
  const [state, dispatch] = useReducer(cartReducer, null, initializeCart);

  // Save to localStorage on every state change
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state));
  }, [state]);

  // Load cart from database when authenticated
  useEffect(() => {
    const loadCart = async () => {
      if (isAuthenticated) {
        try {
          console.log('🔍 CART DEBUG: Fetching cart from API...');
          const { data } = await API.get('/cart');
          console.log('🔍 CART DEBUG: Raw API response:', data);
          
          const cartItems = data.map(item => ({
            ...item.product,
            quantity: item.quantity,
            _id: item.product._id,
            id: item.product._id,
            imageUrl: item.product.imageUrl || item.product.image,
            price: item.product.price || 0,
            name: item.product.name || 'Product',
            description: item.product.description || ''
          }));
          
          console.log('🔍 CART DEBUG: Processed cart items:', cartItems);
          console.log('🔍 CART DEBUG: Setting cart state with', cartItems.length, 'items');
          
          dispatch({ type: 'LOAD_CART', payload: cartItems });
          
          // Clear any stale localStorage data
          if (cartItems.length === 0) {
            localStorage.removeItem('cart');
            sessionStorage.removeItem('cart');
            console.log('🔍 CART DEBUG: Cleared localStorage/sessionStorage');
          }
        } catch (error) {
          console.error('🔍 CART DEBUG: Error loading cart:', error);
          dispatch({ type: 'CLEAR_CART' });
        }
      } else {
        console.log('🔍 CART DEBUG: User not authenticated, loading from localStorage');
        const localCart = JSON.parse(localStorage.getItem('cart')) || [];
        console.log('🔍 CART DEBUG: localStorage cart:', localCart);
        // Ensure localCart is always an array
        const cartArray = Array.isArray(localCart) ? localCart : [];
        dispatch({ type: 'LOAD_CART', payload: cartArray });
      }
    };
    loadCart();
  }, [isAuthenticated]);



  useEffect(() => {
    const handleClearCart = () => {
      dispatch({ type: 'CLEAR_CART' });
    };
    
    const handleLoadCart = (event) => {
      dispatch({ type: 'LOAD_CART', payload: event.detail });
    };
    
    window.addEventListener('clearCart', handleClearCart);
    window.addEventListener('loadCart', handleLoadCart);
    
    return () => {
      window.removeEventListener('clearCart', handleClearCart);
      window.removeEventListener('loadCart', handleLoadCart);
    };
  }, []);

  const addToCart = async (product) => {
    if (isAuthenticated) {
      try {
        const { data } = await API.post('/cart', { productId: product._id, quantity: 1 });
        const cartItems = data.map(item => ({
          ...item.product,
          quantity: item.quantity,
          _id: item.product._id,
          id: item.product._id,
          imageUrl: item.product.imageUrl || item.product.image,
          price: item.product.price || 0,
          name: item.product.name || 'Product',
          description: item.product.description || ''
        }));
        dispatch({ type: 'LOAD_CART', payload: cartItems });
      } catch (error) {
        console.error('Error adding to cart:', error);
      }
    } else {
      dispatch({ type: 'ADD_TO_CART', payload: product });
    }
  };

  const removeFromCart = async (productId) => {
    if (isAuthenticated) {
      try {
        const { data } = await API.delete(`/cart/${productId}`);
        const cartItems = data.map(item => ({
          ...item.product,
          quantity: item.quantity,
          _id: item.product._id,
          id: item.product._id,
          imageUrl: item.product.imageUrl || item.product.image,
          price: item.product.price || 0,
          name: item.product.name || 'Product',
          description: item.product.description || ''
        }));
        dispatch({ type: 'LOAD_CART', payload: cartItems });
      } catch (error) {
        console.error('Error removing from cart:', error);
      }
    } else {
      dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
    }
  };

  const updateQuantity = async (id, quantity) => {
    if (quantity <= 0) {
      await removeFromCart(id);
      return;
    }
    
    try {
      console.log('Updating quantity for product:', id, 'to:', quantity);
      const { data } = await API.put('/cart/update-quantity', {
        productId: id,
        newQuantity: quantity
      });
      
      console.log('Raw API response:', data);
      
      // Handle both possible data structures
      let cartItems;
      if (Array.isArray(data)) {
        cartItems = data.map(item => ({
          ...item.product,
          quantity: item.quantity,
          _id: item.product._id,
          id: item.product._id,
          imageUrl: item.product.imageUrl || item.product.image,
          price: item.product.price || 0,
          name: item.product.name || 'Product',
          description: item.product.description || ''
        }));
      } else {
        // Fallback for unexpected data structure
        console.error('Unexpected data structure:', data);
        cartItems = [];
      }
      
      console.log('Final mapped cart items:', cartItems);
      dispatch({ type: 'LOAD_CART', payload: cartItems });
      
    } catch (error) {
      console.error('Error updating cart quantity:', error);
      toast.error(error.response?.data?.message || 'Failed to update quantity');
    }
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const getCartTotal = () => {
    return Array.isArray(state.items) ? state.items.reduce((total, item) => total + item.price * item.quantity, 0) : 0;
  };

  return (
    <CartContext.Provider value={{
      ...state,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getCartTotal,
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const CartProvider = ({ children }) => {
  return (
    <CartProviderInner>{children}</CartProviderInner>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};