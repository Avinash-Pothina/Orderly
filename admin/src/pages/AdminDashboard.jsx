import { useState, useEffect } from 'react';
import AdminProductForm from '../components/AdminProductForm';
import OrderDetailsModal from '../components/OrderDetailsModal';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { formatOrderDate } from '../utils/dateFormatter';

const AdminDashboard = () => {
  const { logout } = useAuth();
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeOrderTab, setActiveOrderTab] = useState('pending');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    deliveredOrders: 0
  });

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await API.get('/orders');
        setOrders(data);
        
        
        const totalRevenue = data.filter(order => order.status === 'delivered').reduce((sum, order) => sum + order.totalPrice, 0);
        const pendingOrders = data.filter(order => order.status === 'pending').length;
        const deliveredOrders = data.filter(order => order.status === 'delivered').length;
        const totalOrders = deliveredOrders + pendingOrders;
        setStats({ totalOrders, totalRevenue, pendingOrders, deliveredOrders });
      } catch (error) {
        console.error('Error fetching orders:', error);
      }
      setLoading(false);
    };

    fetchOrders();
    fetchProducts();
    
    // Refresh orders every 10 seconds
    const interval = setInterval(fetchOrders, 10000);
    return () => clearInterval(interval);
  }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await API.get('/products');
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const deleteProduct = async (productId) => {
    if (!confirm('Are you sure you want to delete this product?')) {
      return;
    }
    try {
      await API.delete(`/products/${productId}`);
      setProducts(products.filter(product => product._id !== productId));
      toast.success('Product deleted successfully!');
    } catch (error) {
      console.error('Delete error:', error);
      if (error.response?.status === 404) {
        toast.error('Delete endpoint not implemented on backend');
      } else {
        toast.error(error.response?.data?.message || 'Failed to delete product');
      }
    }
  };

  const handleProductAdded = (newProduct) => {
    setProducts([...products, newProduct]);
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      await API.put(`/orders/${orderId}/status`, { status: newStatus });
      setOrders(orders.map(order => 
        order._id === orderId ? { ...order, status: newStatus } : order
      ));
      if (newStatus === 'delivered') {
        toast.success('Delivered!');
      } else {
        toast.success('Order status updated successfully!');
      }
    } catch (error) {
      toast.error('Failed to update order status');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 py-8 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 left-20 w-40 h-40 bg-blue-400/10 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-32 w-32 h-32 bg-purple-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 left-1/3 w-48 h-48 bg-pink-400/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex justify-between items-center mb-12">
          <div className="text-center flex-1">
            <div>
              <h1 className="text-6xl font-bold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent mb-4">
                ⚙️ Admin Dashboard
              </h1>
              <p className="text-2xl text-gray-300 font-light">Manage your catering empire with style</p>
            </div>
          </div>
          <button 
            onClick={logout}
            className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            🚪 Logout
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="glass-admin rounded-3xl admin-shadow p-8 text-center admin-hover">
            <div className="text-6xl mb-4">📋</div>
            <h3 className="text-3xl font-bold text-white mb-2">{stats.totalOrders}</h3>
            <p className="text-gray-300 text-lg">Total Orders</p>
            <div className="mt-4 h-2 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"></div>
          </div>
          
          <div className="glass-admin rounded-3xl admin-shadow p-8 text-center admin-hover">
            <div className="text-6xl mb-4">💰</div>
            <h3 className="text-3xl font-bold text-green-400 mb-2">₹{stats.totalRevenue.toFixed(2)}</h3>
            <p className="text-gray-300 text-lg">Total Revenue</p>
            <div className="mt-4 h-2 bg-gradient-to-r from-green-400 to-teal-500 rounded-full"></div>
          </div>
          
          <div className="glass-admin rounded-3xl admin-shadow p-8 text-center admin-hover">
            <div className="text-6xl mb-4">⏳</div>
            <h3 className="text-3xl font-bold text-yellow-400 mb-2">{stats.pendingOrders}</h3>
            <p className="text-gray-300 text-lg">Pending Orders</p>
            <div className="mt-4 h-2 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"></div>
          </div>
          
          <div className="glass-admin rounded-3xl admin-shadow p-8 text-center admin-hover">
            <div className="text-6xl mb-4">✅</div>
            <h3 className="text-3xl font-bold text-green-400 mb-2">{stats.deliveredOrders}</h3>
            <p className="text-gray-300 text-lg">Delivered Orders</p>
            <div className="mt-4 h-2 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full"></div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
          <div className="glass-admin rounded-3xl admin-shadow p-8">
            <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white p-6 -m-8 mb-8 rounded-t-3xl relative overflow-hidden">
              <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
              <h2 className="text-3xl font-bold relative z-10 flex items-center space-x-3">
                <span>➕</span>
                <span>Add New Product</span>
              </h2>
            </div>
            <AdminProductForm onProductAdded={handleProductAdded} />
          </div>
          
          <div className="glass-admin rounded-3xl admin-shadow p-8">
            <div className="bg-gradient-to-r from-green-400 via-teal-500 to-blue-500 text-white p-6 -m-8 mb-8 rounded-t-3xl relative overflow-hidden">
              <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
              <div className="flex justify-between items-center relative z-10">
                <h2 className="text-3xl font-bold flex items-center space-x-3">
                  <span>📋</span>
                  <span>{activeOrderTab === 'pending' ? 'Pending Orders' : 'Delivered Orders'}</span>
                </h2>
                <button 
                  onClick={() => setActiveOrderTab(activeOrderTab === 'pending' ? 'delivered' : 'pending')}
                  className="bg-white/20 hover:bg-white/30 text-white font-bold py-2 px-4 rounded-lg transition-all duration-200"
                >
                  {activeOrderTab === 'pending' ? 'Delivered Orders' : 'Pending Orders'}
                </button>
              </div>
            </div>
            
            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Loading orders...</p>
              </div>
            ) : (
              <div className="space-y-6 max-h-[40rem] overflow-y-auto pr-2">
                {orders.filter(order => order.status === activeOrderTab).length === 0 ? (
                  <div className="text-center py-8">
                    <div className="text-6xl mb-4">{activeOrderTab === 'pending' ? '📋' : '✅'}</div>
                    <p className="text-gray-300 text-xl">No {activeOrderTab} orders</p>
                  </div>
                ) : (
                  orders.filter(order => order.status === activeOrderTab).sort((a, b) => {
                    if (activeOrderTab === "pending") {
                      // Oldest first → ascending date
                      return new Date(a.createdAt) - new Date(b.createdAt);
                    } else {
                      // Delivered → Newest first → descending date
                      return new Date(b.createdAt) - new Date(a.createdAt);
                    }
                  }).map((order) => (
                  <div key={order._id} className="glass rounded-2xl p-4 hover:bg-white/20 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                      <div className="space-y-1">
                        <h3 className="font-bold text-white text-xl flex items-center space-x-2 cursor-pointer" onClick={() => setSelectedOrder(order)}>
                          <span className="text-2xl">🎆</span>
                          <span>Order #{order._id.slice(-8)}</span>
                        </h3>
                        <p className="text-gray-300 flex items-center space-x-2">
                          <span>👤</span>
                          <span className="font-semibold">{order.user?.name || 'Unknown User'}</span>
                        </p>
                        <p className="text-sm text-gray-900 flex items-center space-x-2">
                          <span>📧</span>
                          <span>{order.user?.email || 'No email'}</span>
                        </p>
                        <p className="text-sm text-gray-900 flex items-center space-x-2">
                          <span>📅</span>
                          <span>{formatOrderDate(order.createdAt)}</span>
                        </p>
                      </div>
                      <div className="text-right space-y-2">
                        
                        <p className="text-2xl font-bold text-green-400">₹{order.totalPrice.toFixed(2)}</p>
                        {activeOrderTab === 'pending' ? (
                          <select 
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                            className="px-4 py-2 rounded-full text-sm font-bold bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-lg border-none outline-none cursor-pointer"
                          >
                            <option className='text-black' value="pending">PENDING</option>
                            <option className="text-black" value="delivered">DELIVERED</option>
                          </select>
                        ) : (
                          <span className="px-4 py-2 rounded-full text-sm font-bold bg-gradient-to-r from-green-400 to-green-500 text-white shadow-lg">
                            DELIVERED
                          </span>
                        )}
                      </div>
                    </div>

                  </div>
                  ))
                )}
              </div>
            )}
          </div>
          
          <div className="glass-admin rounded-3xl admin-shadow p-8">
            <div className="bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 text-white p-6 -m-8 mb-8 rounded-t-3xl relative overflow-hidden">
              <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
              <h2 className="text-3xl font-bold relative z-10 flex items-center space-x-3">
                <span>🍽️</span>
                <span>Current Products</span>
              </h2>
            </div>
            
            <div className="space-y-4 max-h-[42rem] overflow-y-auto pr-2">
              {products.map((product) => (
                <div key={product._id} className="glass rounded-2xl p-4 hover:bg-white/20 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <img src={product.imageUrl} alt={product.name} className="w-12 h-12 object-cover rounded-lg" />
                      <div>
                        <h3 className="font-bold text-white">{product.name}</h3>
                        <p className="text-green-400 font-semibold">₹{product.price}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => deleteProduct(product._id)}
                      className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center space-x-1"
                    >
                      <span>🗑️</span>
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {selectedOrder && (
        <OrderDetailsModal 
          order={selectedOrder} 
          onClose={() => setSelectedOrder(null)} 
        />
      )}
    </div>
  );
};

export default AdminDashboard;