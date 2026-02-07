# Amazon Clone Backend API

## Setup Instructions

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment
Create `.env` file with:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/amazonclone
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

### 3. Start MongoDB
Make sure MongoDB is running on your system.

### 4. Run Server
```bash
npm run dev
```

Server will run on `http://localhost:5000`

---

## API Endpoints

### Authentication

#### Register User
- **POST** `/api/auth/register`
- **Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "123456"
}
```

#### Login User
- **POST** `/api/auth/login`
- **Body:**
```json
{
  "email": "john@example.com",
  "password": "123456"
}
```

#### Get Profile (Protected)
- **GET** `/api/auth/profile`
- **Headers:** `Authorization: Bearer <token>`

### Cart (All Protected)

#### Get Cart
- **GET** `/api/cart`
- **Headers:** `Authorization: Bearer <token>`

#### Update Cart
- **PUT** `/api/cart`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
```json
{
  "cart": [
    {
      "productId": 1,
      "title": "Product Name",
      "price": 29.99,
      "image": "url",
      "category": "electronics",
      "quantity": 2
    }
  ]
}
```

#### Clear Cart
- **DELETE** `/api/cart`
- **Headers:** `Authorization: Bearer <token>`

### Orders (All Protected)

#### Create Order
- **POST** `/api/orders`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
```json
{
  "items": [
    {
      "productId": 1,
      "title": "Product Name",
      "price": 29.99,
      "image": "url",
      "quantity": 2
    }
  ],
  "totalAmount": 59.98,
  "shippingAddress": {
    "address": "123 Main St",
    "city": "New York",
    "postalCode": "10001",
    "country": "USA"
  },
  "paymentMethod": "Cash on Delivery"
}
```

#### Get User Orders
- **GET** `/api/orders`
- **Headers:** `Authorization: Bearer <token>`

#### Get Order by ID
- **GET** `/api/orders/:id`
- **Headers:** `Authorization: Bearer <token>`

---

## Postman Testing

### 1. Register a User
- Method: POST
- URL: `http://localhost:5000/api/auth/register`
- Body (JSON):
```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "123456"
}
```
- Save the `token` from response

### 2. Login
- Method: POST
- URL: `http://localhost:5000/api/auth/login`
- Body (JSON):
```json
{
  "email": "test@example.com",
  "password": "123456"
}
```

### 3. Get Profile
- Method: GET
- URL: `http://localhost:5000/api/auth/profile`
- Headers: `Authorization: Bearer <your_token>`

### 4. Update Cart
- Method: PUT
- URL: `http://localhost:5000/api/cart`
- Headers: `Authorization: Bearer <your_token>`
- Body (JSON):
```json
{
  "cart": [
    {
      "productId": 1,
      "title": "Fjallraven Backpack",
      "price": 109.95,
      "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
      "category": "men's clothing",
      "quantity": 1
    }
  ]
}
```

### 5. Create Order
- Method: POST
- URL: `http://localhost:5000/api/orders`
- Headers: `Authorization: Bearer <your_token>`
- Body (JSON):
```json
{
  "items": [
    {
      "productId": 1,
      "title": "Fjallraven Backpack",
      "price": 109.95,
      "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
      "quantity": 1
    }
  ],
  "totalAmount": 109.95,
  "shippingAddress": {
    "address": "123 Main St",
    "city": "New York",
    "postalCode": "10001",
    "country": "USA"
  }
}
```
