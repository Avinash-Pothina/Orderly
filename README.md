# Orderly - Catering Reservation and Ordering System

## 🎯 Project Overview
Orderly is a comprehensive catering reservation and ordering system designed to connect rural and traditional food vendors with customers worldwide. This platform empowers local caterers to showcase their authentic culinary skills while promoting traditional Indian culture through food.

## 🚀 Live Demo
[Add your deployed URL here]

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [System Architecture](#system-architecture)
- [Installation & Setup](#installation--setup)
- [Usage Guide](#usage-guide)
- [API Documentation](#api-documentation)
- [Testing](#testing)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### User Features
- **User Registration & Authentication** - Secure signup/login with JWT tokens
- **Browse Products** - View all available catering options with detailed descriptions
- **Add to Cart** - Build custom orders with quantity management
- **Address Management** - Save and manage multiple delivery addresses
- **Order Placement** - Secure checkout with order tracking
- **Order History** - View past orders and reorder functionality
- **User Profile** - Manage personal information and preferences

### Admin Features
- **Product Management** - Add, edit, and remove catering products
- **Order Management** - View and update order statuses
- **User Management** - Monitor user activities and orders
- **Analytics Dashboard** - Track sales and performance metrics

### System Features
- **Real-time Updates** - Live product availability and order status
- **Mobile Responsive** - Optimized for all device sizes
- **Secure Payments** - Integrated payment gateway
- **Logging System** - Comprehensive logging for all actions
- **Error Handling** - Robust error handling and user feedback

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI framework
- **Vite** - Build tool and development server
- **Tailwind CSS** - Styling framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Hot Toast** - Notifications

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM (Object Data Modeling)
- **JWT** - Authentication tokens
- **Bcryptjs** - Password hashing
- **Cors** - Cross-origin resource sharing

### Database
- **MongoDB Atlas** - Cloud database
- **Collections**: Users, Products, Orders, Cart

## 🏗️ System Architecture

### High-Level Architecture
```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│   Frontend      │────▶│   Backend API    │────▶│   Database      │
│   (React)       │◀────│   (Node.js)      │◀────│   (MongoDB)     │
└─────────────────┘     └──────────────────┘     └─────────────────┘
         │                        │                        │
         │                        │                        │
    ┌────────┐              ┌────────┐              ┌────────┐
    │  User  │              │ Admin  │              │Vendor  │
    └────────┘              └────────┘              └────────┘
```

### Component Architecture
```
src/
├── components/          # Reusable UI components
├── pages/              # Page-level components
├── context/            # React context providers
├── api/                # API service layer
├── utils/              # Utility functions
└── assets/             # Static assets
```

### API Architecture
```
/api
├── /auth              # Authentication endpoints
├── /products          # Product management
├── /orders            # Order processing
├── /cart              # Shopping cart
└── /payment           # Payment processing
```

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account
- Git

### Backend Setup
```bash
# Clone repository
git clone [your-repo-url]
cd Orderly/backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Edit .env with your configuration

# Start development server
npm run dev
```

### Frontend Setup
```bash
# In a new terminal
cd Orderly/frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

### Admin Setup
```bash
# In a new terminal
cd Orderly/admin

# Install dependencies
npm install

# Start development server
npm run dev
```

## 🚀 Usage Guide

### For Users
1. **Registration**: Create an account at `/register`
2. **Browse Products**: Visit the home page to see available catering options
3. **Add to Cart**: Click "Add to Cart" on any product
4. **Checkout**: Proceed to checkout after adding items to cart
5. **Track Orders**: View order status in "My Orders" section

### For Admins
1. **Login**: Access admin panel at `/admin`
2. **Manage Products**: Add new products or edit existing ones
3. **Process Orders**: Update order statuses and track deliveries
4. **View Analytics**: Monitor sales and user activity

## 📖 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/change-password` - Change password

### Product Endpoints
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Order Endpoints
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id` - Update order status (admin)
- `GET /api/orders/all` - Get all orders (admin)

### Cart Endpoints
- `GET /api/cart` - Get user cart
- `PUT /api/cart` - Update cart items

## 🧪 Testing

### Running Tests
```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

### Test Coverage
- **Unit Tests**: Component and function testing
- **Integration Tests**: API endpoint testing
- **E2E Tests**: Complete user flow testing
- **Performance Tests**: Load and stress testing

## 🚀 Deployment

### Production Build
```bash
# Build frontend
cd frontend
npm run build

# Build admin
cd admin
npm run build

# Start production server
cd backend
npm start
```

### Environment Variables
```env
# Backend (.env)
NODE_ENV=production
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key

# Frontend (.env)
VITE_API_URL=your_backend_api_url
```

### Deployment Options
- **Frontend**: Vercel, Netlify, or AWS S3
- **Backend**: Heroku, AWS EC2, or DigitalOcean
- **Database**: MongoDB Atlas

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Project Lead**: [Your Name]
- **Backend Developer**: [Name]
- **Frontend Developer**: [Name]
- **UI/UX Designer**: [Name]

## 📞 Support

For support, email support@orderly.com or join our Slack channel.
