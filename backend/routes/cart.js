import express from 'express';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';
import logger from '../utils/logger.js';

const router = express.Router();

// GET /api/cart - Fetch user's cart
router.get('/', protect, async (req, res) => {
  try {
    logger.info('Fetching user cart', { userId: req.user._id });
    const user = await User.findById(req.user._id).populate('cart.product');
    logger.info('Cart fetched successfully', { userId: req.user._id, itemCount: user.cart.length });
    res.json(user.cart);
  } catch (error) {
    logger.error('Error fetching cart', { userId: req.user._id, error: error.message });
    res.status(500).json({ message: error.message });
  }
});

// POST /api/cart - Add item to cart or update quantity
router.post('/', protect, async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    logger.info('Adding item to cart', { userId: req.user._id, productId, quantity });
    
    const user = await User.findById(req.user._id);
    const existingItem = user.cart.find(item => item.product.toString() === productId);
    
    if (existingItem) {
      existingItem.quantity += quantity;
      logger.info('Updated existing cart item', { userId: req.user._id, productId, newQuantity: existingItem.quantity });
    } else {
      user.cart.push({ product: productId, quantity });
      logger.info('Added new item to cart', { userId: req.user._id, productId, quantity });
    }
    
    await user.save();
    await user.populate('cart.product');
    res.json(user.cart);
  } catch (error) {
    logger.error('Error adding to cart', { userId: req.user._id, productId: req.body.productId, error: error.message });
    res.status(400).json({ message: error.message });
  }
});

// DELETE /api/cart/:productId - Remove item from cart
router.delete('/:productId', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    user.cart = user.cart.filter(item => item.product.toString() !== req.params.productId);
    await user.save();
    await user.populate('cart.product');
    res.json(user.cart);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT /api/cart/update-quantity - Update item quantity
router.put('/update-quantity', protect, async (req, res) => {
  try {
    const { productId, newQuantity } = req.body;
    
    if (!productId || newQuantity === undefined) {
      return res.status(400).json({ message: 'Product ID and new quantity are required' });
    }
    
    if (newQuantity < 0) {
      return res.status(400).json({ message: 'Quantity cannot be negative' });
    }
    
    logger.info('Updating cart item quantity', { 
      userId: req.user._id, 
      productId, 
      newQuantity 
    });
    
    const user = await User.findById(req.user._id);
    
    // Find the cart item
    const cartItem = user.cart.find(item => 
      item.product.toString() === productId
    );
    
    if (!cartItem) {
      return res.status(404).json({ message: 'Item not found in cart' });
    }
    
    // Update quantity
    cartItem.quantity = newQuantity;
    
    // Remove item if quantity is 0
    if (newQuantity === 0) {
      user.cart = user.cart.filter(item => 
        item.product.toString() !== productId
      );
    }
    
    await user.save();
    await user.populate('cart.product');
    
    logger.info('Cart quantity updated successfully', { 
      userId: req.user._id, 
      productId, 
      newQuantity,
      cartLength: user.cart.length 
    });
    
    res.json(user.cart);
  } catch (error) {
    logger.error('Error updating cart quantity', { 
      userId: req.user._id, 
      error: error.message 
    });
    res.status(500).json({ message: error.message });
  }
});

// DELETE /api/cart/clear - Clear entire cart
router.delete('/clear', protect, async (req, res) => {
  try {
    logger.info('Clearing user cart', { userId: req.user._id });
    
    // Force clear cart with unset and set operations
    await User.updateOne(
      { _id: req.user._id },
      { $unset: { cart: 1 } }
    );
    
    await User.updateOne(
      { _id: req.user._id },
      { $set: { cart: [] } }
    );
    
    // Verify cart is cleared
    const user = await User.findById(req.user._id);
    
    logger.info('Cart cleared successfully', { 
      userId: req.user._id, 
      cartLength: user.cart.length 
    });
    
    res.json({ 
      message: 'Cart cleared successfully',
      cartLength: user.cart.length
    });
  } catch (error) {
    logger.error('Error clearing cart', { userId: req.user._id, error: error.message });
    res.status(400).json({ message: error.message });
  }
});

export default router;
