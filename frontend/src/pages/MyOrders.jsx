/*import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
import toast from 'react-hot-toast';
import { formatOrderDate } from '../utils/dateFormatter';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await API.get('/orders/my-orders');
        setOrders(data);
      } catch (error) {
        console.error('Error fetching orders:', error);
      }
      setLoading(false);
    };

    fetchOrders();
    
    // Refresh orders every 5 seconds for real-time updates
    const interval = setInterval(fetchOrders, 5000);
    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered': return '✅';
      case 'cancelled': return '❌';
      case 'confirmed': return '🚚';
      default: return '⏳';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 text-green-800 border-green-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      case 'confirmed': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    }
  };

  const cancelOrder = async (orderId) => {
    try {
      await API.put(`/orders/${orderId}/cancel`);
      setOrders(orders.map(order => 
        order._id === orderId ? { ...order, status: 'cancelled' } : order
      ));
      toast.success('Order cancelled');
    } catch (error) {
      console.error('Cancel order error:', error);
      toast.error(error.response?.data?.message || 'Failed to cancel order');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 font-semibold">Loading your orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">📋 My Orders</h1>
          <p className="text-gray-600">Track your delicious orders</p>
        </div>
        
        {orders.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-8xl mb-6">📋</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">No Orders Yet</h2>
            <p className="text-xl text-gray-600 mb-8">You haven't placed any orders yet. Start exploring our menu!</p>
            <Link 
              to="/" 
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-4 px-8 rounded-full text-lg font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg inline-flex items-center space-x-2"
            >
              <span>🍽️</span>
              <span>Browse Menu</span>
            </Link>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto space-y-6">
            {orders.map((order, index) => (
              <div 
                key={order._id} 
                className="bg-white rounded-2xl shadow-xl overflow-hidden animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                    <div className="mb-4 sm:mb-0">
                      <h3 className="text-2xl font-bold flex items-center space-x-2">
                        <span>🎆</span>
                        <span>Order #{order._id.slice(-8)}</span>
                      </h3>
                  <div>
                    <p className="text-purple-100 flex items-center space-x-2 mb-2">
                      <span>📅</span>
                      <span>{formatOrderDate(order.createdAt)}</span>
                    </p>
                    {order.deliveryAddress && (
                      <div className="text-sm text-purple-100">
                        <p className="flex items-center space-x-1">
                          <span>📍</span>
                          <span>{order.deliveryAddress.address}, {order.deliveryAddress.city}, {order.deliveryAddress.state} {order.deliveryAddress.zipCode}</span>
                        </p>
                        <p className="flex items-center space-x-1">
                          <span>📞</span>
                          <span>{order.deliveryAddress.phone}</span>
                        </p>
                      </div>
                    )}
                  </div>
                    </div>
                    <div className="text-right space-y-2">
                      <p className="text-3xl font-bold mb-2">₹{order.totalPrice.toFixed(2)}</p>
                      <span className={`px-4 py-2 rounded-full text-sm font-semibold border-2 ${getStatusColor(order.status)} flex items-center space-x-1`}>
                        <span>{getStatusIcon(order.status)}</span>
                        <span className="capitalize">{order.status}</span>
                      </span>
                      {order.status !== 'delivered' && order.status !== 'cancelled' && (
                        <button
                          onClick={() => cancelOrder(order._id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200"
                        >
                          Cancel Order
                        </button>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h4 className="text-lg font-bold text-gray-800 mb-4 flex items-center space-x-2">
                    <span>🍽️</span>
                    <span>Order Items</span>
                  </h4>
                  <div className="grid gap-4">
                    {order.products.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200">
                        <div className="flex items-center space-x-4">
                          <img 
                            src={item.product.imageUrl} 
                            alt={item.product.name}
                            className="w-16 h-16 object-cover rounded-lg shadow-md"
                          />
                          <div>
                            <h5 className="font-semibold text-gray-800">{item.product.name}</h5>
                            <p className="text-gray-600">Quantity: {item.quantity}</p>
                            <p className="text-sm text-gray-500">₹{item.price} each</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-bold text-purple-600">₹{(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {order.status === 'pending' && (
                    <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                      <div className="flex items-center space-x-2 text-yellow-700">
                        <span>⏳</span>
                        <span className="font-semibold">Order Processing</span>
                      </div>
                      <p className="text-sm text-yellow-600 mt-1">Your order is being prepared. We'll notify you once it's ready!</p>
                    </div>
                  )}
                  
                  {order.status === 'confirmed' && (
                    <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
                      <div className="flex items-center space-x-2 text-blue-700">
                        <span>🚚</span>
                        <span className="font-semibold">Out for Delivery</span>
                      </div>
                      <p className="text-sm text-blue-600 mt-1">Your order is on its way! Expected delivery within 30-45 minutes.</p>
                    </div>
                  )}
                  
                  {order.status === 'delivered' && (
                    <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                      <div className="flex items-center space-x-2 text-green-700">
                        <span>✅</span>
                        <span className="font-semibold">Delivered Successfully</span>
                      </div>
                      <p className="text-sm text-green-600 mt-1">Hope you enjoyed your meal! Thank you for choosing Orderly.</p>
                    </div>
                  )}
                  
                  {order.status === 'cancelled' && (
                    <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                      <div className="flex items-center space-x-2 text-red-700">
                        <span>❌</span>
                        <span className="font-semibold">Order Cancelled</span>
                      </div>
                      <p className="text-sm text-red-600 mt-1">This order has been cancelled. You can place a new order anytime.</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )} 
      </div>
    </div>
  );
};

export default MyOrders;*/







import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
import toast from 'react-hot-toast';
import { formatOrderDate } from '../utils/dateFormatter';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await API.get('/orders/my-orders');
        setOrders(data);
      } catch (error) {
        console.error('Error fetching orders:', error);
      }
      setLoading(false);
    };

    fetchOrders();
    
    // Refresh orders every 5 seconds for real-time updates
    const interval = setInterval(fetchOrders, 5000);
    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered': return '✅';
      case 'cancelled': return '❌';
      case 'confirmed': return '🚚';
      default: return '⏳';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 text-green-800 border-green-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      case 'confirmed': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    }
  };

  const cancelOrder = async (orderId) => {
    try {
      await API.put(`/orders/${orderId}/cancel`);
      setOrders(orders.map(order => 
        order._id === orderId ? { ...order, status: 'cancelled' } : order
      ));
      toast.success('Order cancelled');
    } catch (error) {
      console.error('Cancel order error:', error);
      toast.error(error.response?.data?.message || 'Failed to cancel order');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 font-semibold">Loading your orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">📋 My Orders</h1>
          <p className="text-gray-600">Track your delicious orders</p>
        </div>
        
        {orders.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-8xl mb-6">📋</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">No Orders Yet</h2>
            <p className="text-xl text-gray-600 mb-8">You haven't placed any orders yet. Start exploring our menu!</p>
            <Link 
              to="/" 
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-4 px-8 rounded-full text-lg font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg inline-flex items-center space-x-2"
            >
              <span>🍽️</span>
              <span>Browse Menu</span>
            </Link>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto space-y-6">
            {orders.map((order, index) => (
              <div 
                key={order._id} 
                className="bg-white rounded-2xl shadow-xl overflow-hidden animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                    <div className="mb-4 sm:mb-0">
                      <h3 className="text-2xl font-bold flex items-center space-x-2">
                        <span>🎆</span>
                        <span>Order #{order._id.slice(-8)}</span>
                      </h3>
                      <div>
                        <p className="text-purple-100 flex items-center space-x-2 mb-2">
                          <span>📅</span>
                          <span>{formatOrderDate(order.createdAt)}</span>
                        </p>
                        
                        {order.deliveryAddress && (
                          <div className="text-sm text-purple-100">
                            <p className="mt-2 font-semibold underline">Delivery Address:</p>
                            <p className="flex items-center space-x-1">
                              <span>🏠</span>
                              <span>{order.deliveryAddress.addressLine1}, {order.deliveryAddress.city}, {order.deliveryAddress.state} {order.deliveryAddress.zipCode}</span>
                            </p>
                            <p className="flex items-center space-x-1">
                              <span>📞</span> 
                              <span>{order.deliveryAddress.phone}</span>
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="text-right space-y-2">
                      <p className="text-3xl font-bold mb-2">₹{order.totalPrice.toFixed(2)}</p>
                      <span className={`px-4 py-2 rounded-full text-sm font-semibold border-2 ${getStatusColor(order.status)} flex items-center space-x-1`}>
                        <span>{getStatusIcon(order.status)}</span>
                        <span className="capitalize">{order.status}</span>
                      </span>
                      {order.status !== 'delivered' && order.status !== 'cancelled' && (
                        <button
                          onClick={() => cancelOrder(order._id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200"
                        >
                          Cancel Order
                        </button>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h4 className="text-lg font-bold text-gray-800 mb-4 flex items-center space-x-2">
                    <span>🍽️</span>
                    <span>Order Items</span>
                  </h4>
                  <div className="grid gap-4">
                    {order.products.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200">
                        <div className="flex items-center space-x-4">
                          <img 
                            src={item.product.imageUrl} 
                            alt={item.product.name}
                            className="w-16 h-16 object-cover rounded-lg shadow-md"
                          />
                          <div>
                            <h5 className="font-semibold text-gray-800">{item.product.name}</h5>
                            <p className="text-gray-600">Quantity: {item.quantity}</p>
                            <p className="text-sm text-gray-500">₹{item.price} each</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-bold text-purple-600">₹{(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {order.status === 'pending' && (
                    <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                      <div className="flex items-center space-x-2 text-yellow-700">
                        <span>⏳</span>
                        <span className="font-semibold">Order Processing</span>
                      </div>
                      <p className="text-sm text-yellow-600 mt-1">Your order is being prepared. We'll notify you once it's ready!</p>
                    </div>
                  )}
                  
                  {order.status === 'confirmed' && (
                    <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
                      <div className="flex items-center space-x-2 text-blue-700">
                        <span>🚚</span>
                        <span className="font-semibold">Out for Delivery</span>
                      </div>
                      <p className="text-sm text-blue-600 mt-1">Your order is on its way! Expected delivery within 30-45 minutes.</p>
                    </div>
                  )}
                  
                  {order.status === 'delivered' && (
                    <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                      <div className="flex items-center space-x-2 text-green-700">
                        <span>✅</span>
                        <span className="font-semibold">Delivered Successfully</span>
                      </div>
                      <p className="text-sm text-green-600 mt-1">Hope you enjoyed your meal! Thank you for choosing Orderly.</p>
                    </div>
                  )}
                  
                  {order.status === 'cancelled' && (
                    <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                      <div className="flex items-center space-x-2 text-red-700">
                        <span>❌</span>
                        <span className="font-semibold">Order Cancelled</span>
                      </div>
                      <p className="text-sm text-red-600 mt-1">This order has been cancelled. You can place a new order anytime.</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )} 
      </div>
    </div>
  );
};

export default MyOrders;