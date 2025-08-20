# Low-Level Design Document - Orderly Catering System

## 1. Introduction

### 1.1 Purpose
This document provides the detailed low-level design specifications for the Orderly catering reservation and ordering system, including class diagrams, sequence diagrams, database schemas, and API specifications.

### 1.2 Scope
Covers the complete implementation details for user management, product catalog, order processing, and cart functionality.

## 2. Class Design

### 2.1 User Management Classes

#### User Class
```javascript
class User {
  constructor(userData) {
    this._id = userData._id || new ObjectId();
    this.name = userData.name;
    this.email = userData.email;
    this.password = userData.password; // Hashed
    this.role = userData.role || 'user';
    this.addresses = userData.addresses || [];
    this.defaultAddress = userData.defaultAddress || 0;
    this.cart = userData.cart || [];
    this.createdAt = userData.createdAt || new Date();
    this.updatedAt = userData.updatedAt || new Date();
  }

  // Methods
  addAddress(address) {
    this.addresses.push(address);
    this.updatedAt = new Date();
  }

  removeAddress(index) {
    this.addresses.splice(index, 1);
    if (this.defaultAddress >= this.addresses.length) {
      this.defaultAddress = 0;
    }
    this.updatedAt = new Date();
  }

  setDefaultAddress(index) {
    if (index >= 0 && index < this.addresses.length) {
      this.defaultAddress = index;
      this.updatedAt = new Date();
    }
  }

  addToCart(productId, quantity) {
    const existingItem = this.cart.find(item => item.product.toString() === productId);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.cart.push({ product: productId, quantity });
    }
    this.updatedAt = new Date();
  }

  removeFromCart(productId) {
    this.cart = this.cart.filter(item => item.product.toString() !== productId);
    this.updatedAt = new Date();
  }

  clearCart() {
    this.cart = [];
    this.updatedAt = new Date();
  }
}
```

### 2.2 Product Management Classes

#### Product Class
```javascript
class Product {
  constructor(productData) {
    this._id = productData._id || new ObjectId();
    this.name = productData.name;
    this.description = productData.description;
    this.price = productData.price;
    this.category = productData.category;
    this.images = productData.images || [];
    this.stock = productData.stock || 0;
    this.vendor = productData.vendor;
    this.createdAt = productData.createdAt || new Date();
    this.updatedAt = productData.updatedAt || new Date();
  }

  // Methods
  updateStock(quantity) {
    this.stock += quantity;
    this.updatedAt = new Date();
  }

  isInStock() {
    return this.stock > 0;
  }

  addImage(imageUrl) {
    this.images.push(imageUrl);
    this.updatedAt = new Date();
  }

  removeImage(imageUrl) {
    this.images = this.images.filter(img => img !== imageUrl);
    this.updatedAt = new Date();
  }
}
```

### 2.3 Order Management Classes

#### Order Class
```javascript
class Order {
  constructor(orderData) {
    this._id = orderData._id || new ObjectId();
    this.user = orderData.user;
    this.items = orderData.items;
    this.totalAmount = orderData.totalAmount;
    this.deliveryAddress = orderData.deliveryAddress;
    this.status = orderData.status || 'pending';
    this.paymentStatus = orderData.paymentStatus || 'pending';
    this.createdAt = orderData.createdAt || new Date();
    this.updatedAt = orderData.updatedAt || new Date();
  }

  // Methods
  updateStatus(newStatus) {
    const validStatuses = ['pending', 'confirmed', 'preparing', 'delivered', 'cancelled'];
    if (validStatuses.includes(newStatus)) {
      this.status = newStatus;
      this.updatedAt = new Date();
    }
  }

  updatePaymentStatus(newStatus) {
    const validStatuses = ['pending', 'paid', 'failed', 'refunded'];
    if (validStatuses.includes(newStatus)) {
      this.paymentStatus = newStatus;
      this.updatedAt = new Date();
    }
  }

  calculateTotal() {
    return this.items.reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0);
  }
}
```

### 2.4 Cart Management Classes

#### Cart Class
```javascript
class Cart {
  constructor() {
    this.items = [];
    this.total = 0;
  }

  addItem(product, quantity) {
    const existingItem = this.items.find(item => item.product._id === product._id);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.items.push({
        product: product,
        quantity: quantity,
        price: product.price
      });
    }
    this.calculateTotal();
  }

  removeItem(productId) {
    this.items = this.items.filter(item => item.product._id !== productId);
    this.calculateTotal();
  }

  updateQuantity(productId, newQuantity) {
    const item = this.items.find(item => item.product._id === productId);
    if (item) {
      item.quantity = newQuantity;
      if (item.quantity <= 0) {
        this.removeItem(productId);
      }
    }
    this.calculateTotal();
  }

  clear() {
    this.items = [];
    this.total = 0;
  }

  calculateTotal() {
    this.total = this.items.reduce((sum, item) => {
      return sum + (item.price * item.quantity);
    }, 0);
  }

  getItemCount() {
    return this.items.reduce((count, item) => count + item.quantity, 0);
  }
}
```

## 3. Database Schema Design

### 3.1 User Schema
```javascript
const userSchema = {
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: [/\S+@\S+\.\S+/, 'is invalid']
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  role: {
    type: String,
    enum: ['user', 'admin', 'vendor'],
    default: 'user'
  },
  addresses: [{
    name: String,
    phone: String,
    street: String,
    city: String,
    state: String,
    zipCode: String,
    isDefault: Boolean
  }],
  defaultAddress: {
    type: Number,
    default: 0
  },
  cart: [{
    product: {
      type: ObjectId,
      ref: 'Product'
    },
    quantity: {
      type: Number,
      default: 1
    }
  }]
};
```

### 3.2 Product Schema
```javascript
const productSchema = {
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  description: {
    type: String,
    required: true,
    maxlength: 2000
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  category: {
    type: String,
    required: true,
    enum: ['main-course', 'dessert', 'beverage', 'starter', 'combo']
  },
  images: [{
    type: String,
    required: true
  }],
  stock: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  vendor: {
    type: ObjectId,
    ref: 'User',
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  }
};
```

### 3.3 Order Schema
```javascript
const orderSchema = {
  user: {
    type: ObjectId,
    ref: 'User',
    required: true
  },
  items: [{
    product: {
      type: ObjectId,
      ref: 'Product',
      required: true
    },
    name: String,
    price: Number,
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    image: String
  }],
  totalAmount: {
    type: Number,
    required: true,
    min: 0
  },
  deliveryAddress: {
    name: String,
    phone: String,
    street: String,
    city: String,
    state: String,
    zipCode: String
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'preparing', 'delivered', 'cancelled'],
    default: 'pending'
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed', 'refunded'],
    default: 'pending'
  },
  paymentMethod: {
    type: String,
    enum: ['cod', 'online'],
    default: 'cod'
  }
};
```

## 4. API Specifications

### 4.1 Authentication APIs

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123",
  "role": "user"
}

Response:
{
  "success": true,
  "data": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "token": "jwt_token"
  }
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepassword123"
}

Response:
{
  "success": true,
  "data": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "token": "jwt_token"
  }
}
```

### 4.2 Product APIs

#### Get All Products
```http
GET /api/products?page=1&limit=10&category=main-course

Response:
{
  "success": true,
  "data": {
    "products": [...],
    "totalPages": 5,
    "currentPage": 1,
    "totalProducts": 50
  }
}
```

#### Create Product (Admin)
```http
POST /api/products
Authorization: Bearer jwt_token
Content-Type: application/json

{
  "name": "Butter Chicken",
  "description": "Delicious butter chicken with naan",
  "price": 350,
  "category": "main-course",
  "images": ["image1.jpg", "image2.jpg"],
  "stock": 20
}
```

### 4.3 Order APIs

#### Create Order
```http
POST /api/orders
Authorization: Bearer jwt_token
Content-Type: application/json

{
  "items": [
    {
      "product": "product_id",
      "quantity": 2
    }
  ],
  "deliveryAddress": {
    "name": "John Doe",
    "phone": "9876543210",
    "street": "123 Main St",
    "city": "Mumbai",
    "state": "Maharashtra",
    "zipCode": "400001"
  },
  "paymentMethod": "cod"
}

Response:
{
  "success": true,
  "data": {
    "_id": "order_id",
    "items": [...],
    "totalAmount": 700,
    "status": "pending",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

## 5. Sequence Diagrams

### 5.1 User Registration Flow
```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant Database
    
    User->>Frontend: Fill registration form
    Frontend->>Frontend: Validate input
    Frontend->>Backend: POST /api/auth/register
    Backend->>Database: Check if email exists
    Database-->>Backend: Email not found
    Backend->>Backend: Hash password
    Backend->>Database: Create user
    Database-->>Backend: User created
    Backend-->>Frontend: Return user + token
    Frontend-->>User: Redirect to dashboard
```

### 5.2 Order Placement Flow
```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant Database
    
    User->>Frontend: Add items to cart
    User->>Frontend: Proceed to checkout
    Frontend->>Backend: POST /api/orders
    Backend->>Database: Validate products
    Backend->>Database: Check stock
    Backend->>Database: Create order
    Backend->>Database: Update stock
    Database-->>Backend: Order created
    Backend-->>Frontend: Return order details
    Frontend-->>User: Show order confirmation
```

## 6. Error Handling

### 6.1 Error Response Format
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid email format",
    "details": {
      "field": "email",
      "value": "invalid-email"
    }
  }
}
```

### 6.2 Error Codes
- `VALIDATION_ERROR` - Input validation failed
- `AUTHENTICATION_ERROR` - Invalid credentials
- `AUTHORIZATION_ERROR` - Insufficient permissions
- `NOT_FOUND` - Resource not found
- `SERVER_ERROR` - Internal server error

## 7. Validation Rules

### 7.1 User Validation
- **Name**: Required, 2-100 characters
- **Email**: Required, valid email format, unique
- **Password**: Required, minimum 6 characters
- **Role**: Must be 'user', 'admin', or 'vendor'

### 7.2 Product Validation
- **Name**: Required, 2-200 characters
- **Description**: Required, 10-2000 characters
- **Price**: Required, positive number
- **Category**: Must be from predefined categories
- **Stock**: Required, non-negative integer

### 7.3 Order Validation
- **Items**: Required, non-empty array
- **Delivery Address**: Required, all fields must be provided
- **Payment Method**: Must be 'cod' or 'online'

## 8. Security Considerations

### 8.1 Input Sanitization
- SQL injection prevention through Mongoose
- XSS prevention through React
- Input validation on both client and server

### 8.2 Authentication
- JWT tokens with 30-day expiration
- Password hashing with bcryptjs
- Role-based access control

### 8.3 Rate Limiting
- API rate limiting to prevent abuse
- Login attempt limiting
- Request size limits

## 9. Performance Optimization

### 9.1 Database Optimization
- Indexes on frequently queried fields
- Pagination for large datasets
- Selective field population

### 9.2 API Optimization
- Response compression
- Caching strategies
- Efficient query building

### 9.3 Frontend Optimization
- Image lazy loading
- Code splitting
- Bundle optimization
