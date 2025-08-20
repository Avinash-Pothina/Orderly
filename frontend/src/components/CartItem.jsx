import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleRemove = () => {
    removeFromCart(item._id);
    toast.success('Item removed from cart', {
      icon: '🗑️',
      style: {
        borderRadius: '10px',
        background: '#333',
        color: '#fff',
      },
    });
  };

  const handleQuantityChange = async (newQuantity) => {
    // Prevent rapid clicks by disabling buttons during async operations
    const buttons = document.querySelectorAll(`[data-product-id="${item._id}"]`);
    buttons.forEach(btn => btn.disabled = true);
    
    try {
      await updateQuantity(item._id, newQuantity);
      
      // Show appropriate toast based on the change
      if (newQuantity > item.quantity) {
        toast.success('Quantity increased!', {
          icon: '➕',
          style: {
            borderRadius: '10px',
            background: '#333',
            color: '#fff',
          },
        });
      } else if (newQuantity < item.quantity && newQuantity > 0) {
        toast.success('Quantity decreased!', {
          icon: '➖',
          style: {
            borderRadius: '10px',
            background: '#333',
            color: '#fff',
          },
        });
      }
    } catch (error) {
      console.error('Error updating quantity:', error);
    } finally {
      // Re-enable buttons
      buttons.forEach(btn => btn.disabled = false);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 hover:bg-gray-50 transition-colors duration-200">
      <div className="flex items-center space-x-4 mb-4 sm:mb-0">
        <div className="relative group">
          <img 
            src={item.imageUrl} 
            alt={item.name}
            className="w-20 h-20 object-cover rounded-xl shadow-md group-hover:scale-105 transition-transform duration-200"
          />
          <div className="absolute inset-0 bg-black/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
        </div>
        <div>
          <h3 className="font-bold text-lg text-gray-800">{item.name}</h3>
          <p className="text-purple-600 font-semibold text-lg">₹{item.price}</p>
          <p className="text-sm text-gray-500">Subtotal: ₹{(item.price * item.quantity).toFixed(2)}</p>
        </div>
      </div>
      
      <div className="flex items-center space-x-3">
        <div className="flex items-center bg-gray-100 rounded-full p-1">
          <button 
            onClick={() => handleQuantityChange(item.quantity - 1)}
            className="bg-white hover:bg-red-100 text-red-600 w-8 h-8 rounded-full flex items-center justify-center font-bold transition-colors duration-200 shadow-sm"
            disabled={item.quantity <= 1}
            data-product-id={item._id}
          >
            −
          </button>
          <span className="px-4 py-1 font-bold text-lg min-w-[3rem] text-center">{item.quantity}</span>
          <button 
            onClick={() => handleQuantityChange(item.quantity + 1)}
            className="bg-white hover:bg-green-100 text-green-600 w-8 h-8 rounded-full flex items-center justify-center font-bold transition-colors duration-200 shadow-sm"
            data-product-id={item._id}
          >
            +
          </button>
        </div>
        
        <button 
          onClick={handleRemove}
          className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-4 py-2 rounded-full font-semibold transition-all duration-200 transform hover:scale-105 shadow-md flex items-center space-x-2"
        >
          <span>🗑️</span>
          <span className="hidden sm:block">Remove</span>
        </button>
      </div>
    </div>
  );
};

export default CartItem;