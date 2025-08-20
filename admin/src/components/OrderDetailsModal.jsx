import { formatOrderDate } from '../utils/dateFormatter';

const OrderDetailsModal = ({ order, onClose }) => {
  return (
    <div className="fixed inset-0 bg-transparent bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto shadow-2xl border-2 border-gray-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Order Details #{order._id.slice(-8)}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>
        
        <div className="mb-4">
          <p className="text-gray-600"><b>Customer:</b> {order.user?.name || 'Unknown'}</p>
          <p className="text-gray-600"><b>Email:</b> {order.user?.email || 'No email'}</p>
          <p className="text-gray-600"><b>Order Date:</b> {formatOrderDate(order.createdAt)}</p>
          {order.deliveryAddress && (
            <div className="text-gray-600">
              <p className="font-bold">Delivery Address:</p>
              <p>{order.deliveryAddress.fullName}</p>
              <p>{order.deliveryAddress.addressLine1}</p>
              {order.deliveryAddress.addressLine2 && <p>{order.deliveryAddress.addressLine2}</p>}
              <p>{order.deliveryAddress.city}, {order.deliveryAddress.state} {order.deliveryAddress.zipCode}</p>
              <p><b>Phone:</b> {order.deliveryAddress.phone}</p>
            </div>
          )}
          <p className="text-gray-600">Total: ₹{order.totalPrice}</p>
        </div>
        
        <div className="border-t pt-4">
          <h3 className="text-lg font-semibold mb-4">Products:</h3>
          <div className="space-y-3">
            {order.products?.map((item, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-100 rounded-lg border border-gray-300">
                <div>
                  <p className="font-bold text-gray-900">{item.product?.name || 'Unknown Product'}</p>
                  <p className="text-sm text-gray-700 font-medium">Quantity: {item.quantity}</p>
                </div>
                <p className="font-bold text-lg text-gray-900">₹{item.price}</p>
              </div>
            )) || <p className="text-gray-500">No products found</p>}
          </div>
        </div>
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsModal;