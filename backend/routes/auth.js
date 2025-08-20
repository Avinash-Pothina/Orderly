import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || 'user',
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        addresses: user.addresses,
        defaultAddress: user.defaultAddress,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) 
  {
    res.status(400).json({ message: error.message });
  }
});

// Update user profile
router.put('/profile', protect, async (req, res) => {
  try {
    const { name, email } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, email },
      { new: true }
    ).select('-password');
    res.json(user);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Change password
router.put('/change-password', protect, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user.id);
    
    if (!(await bcrypt.compare(currentPassword, user.password))) {
      return res.status(400).json({ message: 'Current password is incorrect' });
    }
    
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);
    user.password = hashedPassword;
    await user.save();
    res.json({ message: 'Password changed successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get user cart
router.get('/cart', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('cart.product');
    res.json(user.cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update user cart
router.put('/cart', protect, async (req, res) => {
  try {
    const { cart } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { cart },
      { new: true }
    ).populate('cart.product');
    res.json(user.cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add or update user address
router.put('/address', protect, async (req, res) => {
  try {
    const { address, index } = req.body;
    const user = await User.findById(req.user.id);
    
    if (index !== undefined && index >= 0 && index < user.addresses.length) {
      // Update existing address
      user.addresses[index] = address;
    } else {
      // Add new address
      user.addresses.push(address);
    }
    
    await user.save();
    res.json({
      addresses: user.addresses,
      defaultAddress: user.defaultAddress
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get user addresses
router.get('/address', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('addresses defaultAddress');
    res.json({
      addresses: user.addresses,
      defaultAddress: user.defaultAddress
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Set default address
router.put('/address/default', protect, async (req, res) => {
  try {
    const { index } = req.body;
    const user = await User.findById(req.user.id);
    
    if (index >= 0 && index < user.addresses.length) {
      user.defaultAddress = index;
      await user.save();
      res.json({ defaultAddress: user.defaultAddress });
    } else {
      res.status(400).json({ message: 'Invalid address index' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete address
router.delete('/address', protect, async (req, res) => {
  try {
    const { index } = req.body;
    const user = await User.findById(req.user.id);
    
    if (index >= 0 && index < user.addresses.length) {
      user.addresses.splice(index, 1);
      
      // Reset default address if it was the deleted one
      if (user.defaultAddress === index) {
        user.defaultAddress = 0;
      } else if (user.defaultAddress > index) {
        user.defaultAddress = Math.max(0, user.defaultAddress - 1);
      }
      
      await user.save();
      res.json({
        addresses: user.addresses,
        defaultAddress: user.defaultAddress
      });
    } else {
      res.status(400).json({ message: 'Invalid address index' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
