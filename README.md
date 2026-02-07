# Amazon Clone - E-commerce Web Application

A complete Amazon-like e-commerce web application built with React 18, Vite, and Tailwind CSS.

## Features

- 🏠 Home page with product grid
- 📦 Product details page with large images
- 🛒 Shopping cart with quantity controls
- ➕ Add to cart / Remove from cart functionality
- 💰 Real-time price calculation
- ⭐ Product ratings display
- 🔐 Login & Register UI (no backend)
- ⚡ Loading spinner while fetching data
- 📱 Fully responsive design
- 💾 Cart persistence with localStorage

## Tech Stack

- **Frontend Framework:** React 18
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Routing:** React Router DOM v6
- **State Management:** Context API
- **API:** FakeStore API (https://fakestoreapi.com/products)

## Folder Structure

```
amazonclone/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Loader.jsx
│   │   ├── ProductCard.jsx
│   │   └── Rating.jsx
│   ├── context/
│   │   └── CartContext.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Cart.jsx
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Commands to Run

```powershell
# Navigate to project directory
cd amazonclone

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The application will run on `http://localhost:5173`

## Features Breakdown

### Home Page
- Displays all products in a responsive grid
- Hero banner with gradient
- Product cards with image, title, price, rating
- Add to cart button on each card

### Product Details Page
- Large product image
- Full product description
- Rating and review count
- Add to cart and Buy Now buttons
- Back navigation

### Shopping Cart
- Product image and details
- Quantity increase/decrease controls
- Remove item functionality
- Real-time subtotal calculation
- Order summary with total price
- Empty cart state

### Authentication Pages
- Login form with email and password
- Register form with validation
- Password confirmation
- Demo alerts (no backend integration)

### Global Features
- Sticky header with cart count badge
- Search bar (UI only)
- Responsive design for all screen sizes
- Loading spinner during API calls
- Error handling with retry option

## API Integration

Uses FakeStore API for product data:
- GET `/products` - Fetch all products
- GET `/products/:id` - Fetch single product

## State Management

Context API manages:
- Cart items
- Add/remove/update cart operations
- Cart total calculation
- Cart count for badge
- localStorage persistence

## Responsive Design

- Mobile: Single column layout
- Tablet: 2-column grid
- Desktop: 3-4 column grid
- Sticky header on all devices

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - Free to use for learning and personal projects
