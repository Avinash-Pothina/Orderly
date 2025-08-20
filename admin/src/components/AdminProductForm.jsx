import { useState } from 'react';
import API from '../api/axios';
import toast from 'react-hot-toast';

const AdminProductForm = ({ onProductAdded }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    imageUrl: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await API.post('/products', {
        ...formData,
        price: parseFloat(formData.price),
      });
      
      toast.success('Product added successfully! 🎉');
      setFormData({ name: '', description: '', price: '', imageUrl: '' });
      onProductAdded(data);
    } catch (error) {
      toast.error('Failed to add product');
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div>
        <label className="block text-lg font-bold text-white mb-3 flex items-center space-x-2">
          <span className="text-2xl">🍽️</span>
          <span>Product Name</span>
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full px-6 py-4 bg-white/20 border-2 border-white/30 rounded-2xl focus:border-purple-400 focus:outline-none transition-all duration-300 text-white placeholder-gray-300 backdrop-blur-sm"
          placeholder="Enter product name"
          required
        />
      </div>

      <div>
        <label className="block text-lg font-bold text-white mb-3 flex items-center space-x-2">
          <span className="text-2xl">📝</span>
          <span>Description</span>
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="w-full px-6 py-4 bg-white/20 border-2 border-white/30 rounded-2xl focus:border-purple-400 focus:outline-none transition-all duration-300 text-white placeholder-gray-300 backdrop-blur-sm resize-none"
          rows="4"
          placeholder="Describe your delicious product"
          required
        />
      </div>

      <div>
        <label className="block text-lg font-bold text-white mb-3 flex items-center space-x-2">
          <span className="text-2xl">💰</span>
          <span>Price (INR)</span>
        </label>
        <div className="relative">
          <span className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-300 font-semibold">₹</span>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            className="w-full pl-12 pr-6 py-4 bg-white/20 border-2 border-white/30 rounded-2xl focus:border-purple-400 focus:outline-none transition-all duration-300 text-white placeholder-gray-300 backdrop-blur-sm"
            step="0.01"
            min="0"
            placeholder="0.00"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-lg font-bold text-white mb-3 flex items-center space-x-2">
          <span className="text-2xl">🖼️</span>
          <span>Image URL</span>
        </label>
        <input
          type="url"
          name="imageUrl"
          value={formData.imageUrl}
          onChange={handleChange}
          className="w-full px-6 py-4 bg-white/20 border-2 border-white/30 rounded-2xl focus:border-purple-400 focus:outline-none transition-all duration-300 text-white placeholder-gray-300 backdrop-blur-sm"
          placeholder="https://example.com/image.jpg"
          required
        />
        {formData.imageUrl && (
          <div className="mt-3">
            <img 
              src={formData.imageUrl} 
              alt="Preview" 
              className="w-full h-32 object-cover rounded-lg border-2 border-gray-200"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 hover:from-purple-600 hover:via-pink-600 hover:to-red-600 text-white font-bold py-6 px-8 rounded-2xl transition-all duration-300 transform hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-glow"
      >
        {loading ? (
          <div className="flex items-center justify-center space-x-2">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            <span>Adding Product...</span>
          </div>
        ) : (
          <span className="flex items-center justify-center space-x-2">
            <span>✨</span>
            <span>Add Product</span>
          </span>
        )}
      </button>
    </form>
  );
};

export default AdminProductForm;