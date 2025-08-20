import { useState, useEffect } from 'react';
import API from '../api/axios';
import toast from 'react-hot-toast';
import { formatOrderDate } from '../utils/dateFormatter';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('pending');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const { data } = await API.get('/orders');
      setOrders(data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
    setLoading(false);
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      await API.put(`/orders/${orderId}/status`, { status: newStatus });
      setOrders(orders.map(order => 
        order._id === orderId ? { ...order, status: newStatus } : order
      ));
      if (newStatus === 'delivered') {
        toast.success('Delivered!');
      }
    } catch (error) {
      toast.error('Failed to update order status');
    }
  };

  const pendingOrders = orders.filter(order => order.status === 'pending');
  const deliveredOrders = orders.filter(order => order.status === 'delivered');

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-white text-center mb-8">📋 Order Management</h1>
        
        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white/10 rounded-xl p-2 flex space-x-2">
            <button
              onClick={() => setActiveTab('pending')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'pending'
                  ? 'bg-yellow-500 text-white shadow-lg'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              Pending Orders ({pendingOrders.length})
            </button>
            <button
              onClick={() => setActiveTab('delivered')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'delivered'
                  ? 'bg-green-500 text-white shadow-lg'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              Delivered Orders ({deliveredOrders.length})
            </button>
          </div>
        </div>

        {/* Orders List */}
        <div className="max-w-4xl mx-auto">
          {activeTab === 'pending' && (
            <div className="space-y-4">
              {pendingOrders.length === 0 ? (
                <div className="text-center text-white py-8">
                  <div className="text-6xl mb-4">📋</div>
                  <p className="text-xl">No pending orders</p>
                </div>
              ) : (
                pendingOrders.map((order) => (
                  <div key={order._id} className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
                    <div className="flex justify-between items-start">
                      <div className="space-y-2">
                        <h3 className="text-xl font-bold text-white">
                          Order #{order._id.slice(-8)}
                        </h3>
                        <p className="text-gray-300">{order.user.name}</p>
                        <p className="text-gray-400">{order.user.email}</p>
                        <p className="text-gray-400 text-sm flex items-center space-x-2">
                          <span>📅</span>
                          <span>{formatOrderDate(order.createdAt)}</span>
                        </p>
                        <p className="text-green-400 font-semibold">₹{order.totalPrice.toFixed(2)}</p>
                      </div>
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                        className="px-4 py-2 rounded-lg bg-yellow-500 text-white font-semibold border-none outline-none cursor-pointer"
                      >
                        <option value="pending">Pending</option>
                        <option value="delivered">Delivered</option>
                      </select>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'delivered' && (
            <div className="space-y-4">
              {deliveredOrders.length === 0 ? (
                <div className="text-center text-white py-8">
                  <div className="text-6xl mb-4">✅</div>
                  <p className="text-xl">No delivered orders</p>
                </div>
              ) : (
                deliveredOrders.map((order) => (
                  <div key={order._id} className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
                    <div className="flex justify-between items-start">
                      <div className="space-y-2">
                        <h3 className="text-xl font-bold text-white">
                          Order #{order._id.slice(-8)}
                        </h3>
                        <p className="text-gray-300">{order.user.name}</p>
                        <p className="text-gray-400">{order.user.email}</p>
                        <p className="text-gray-400 text-sm flex items-center space-x-2">
                          <span>📅</span>
                          <span>{formatOrderDate(order.createdAt)}</span>
                        </p>
                        <p className="text-green-400 font-semibold">₹{order.totalPrice.toFixed(2)}</p>
                      </div>
                      <span className="px-4 py-2 rounded-lg bg-green-500 text-white font-semibold">
                        Delivered
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminOrders;

