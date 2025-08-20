import { createContext, useContext, useReducer, useEffect, useState } from 'react';
import API from '../api/axios';

const AuthContext = createContext();

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
      };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    isAuthenticated: false,
  });

  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem('token');
      const user = localStorage.getItem('user');
      if (token && user) {
        const userData = JSON.parse(user);
        dispatch({ type: 'LOGIN', payload: userData });
        
        // Load cart from database on app initialization
        try {
          const { data } = await API.get('/cart');
          const cartItems = data.map(item => ({
            ...item.product,
            quantity: item.quantity
          }));
          window.dispatchEvent(new CustomEvent('loadCart', { detail: cartItems }));
        } catch (error) {
          // Silently fail if backend is not available
          console.warn('Backend not available, using localStorage cart');
        }
      }
      setLoading(false);
    };
    
    initializeAuth();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  const login = async (userData) => {
    localStorage.setItem('token', userData.token);
    localStorage.setItem('user', JSON.stringify(userData));
    dispatch({ type: 'LOGIN', payload: userData });
    
    // Fetch user's cart from database
    try {
      const { data } = await API.get('/cart');
      const cartItems = data.map(item => ({
        ...item.product,
        quantity: item.quantity
      }));
      window.dispatchEvent(new CustomEvent('loadCart', { detail: cartItems }));
    } catch (error) {
      console.warn('Backend not available, using localStorage cart');
    }
  };

  const logout = () => {
    // Clear all authentication data
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('cart');
    sessionStorage.clear();
    
    // Update auth state
    dispatch({ type: 'LOGOUT' });
    
    // Clear cart state
    window.dispatchEvent(new CustomEvent('clearCart'));
    
    // Force redirect to home page
    window.location.href = '/';
  };

  const updateUser = (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));
    dispatch({ type: 'LOGIN', payload: userData });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};