import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import ProductDetails from './pages/ProductDetails'
import Category from './pages/Category'
import Cart from './pages/Cart'
import Login from './pages/Login'
import Register from './pages/Register'
import ScrollToTop from './components/ScrollToTop'

import Checkout from './pages/Checkout'
import OrderSuccess from './pages/OrderSuccess'
import SearchResults from './pages/SearchResults'
import { SearchProvider } from './context/SearchContext'
import { ProductProvider } from './context/ProductContext'

// Creating a ScrollToTop component to handle scroll reset on route change
const ScrollToTopWrapper = () => {
    return <ScrollToTop />
}

function App() {
    return (
        <AuthProvider>
            <CartProvider>
                <ProductProvider>
                    <SearchProvider>
                        <Router>
                            <ScrollToTopWrapper />
                            <Header />
                            <main>
                                <Routes>
                                    <Route path="/" element={<Home />} />
                                    <Route path="/product/:id" element={<ProductDetails />} />
                                    <Route path="/category/:name" element={<Category />} />
                                    <Route path="/cart" element={<Cart />} />
                                    <Route path="/login" element={<Login />} />
                                    <Route path="/register" element={<Register />} />
                                    <Route path="/checkout" element={<Checkout />} />
                                    <Route path="/order-success" element={<OrderSuccess />} />
                                    <Route path="/search" element={<SearchResults />} />
                                </Routes>
                            </main>
                            <Footer />
                        </Router>
                    </SearchProvider>
                </ProductProvider>
            </CartProvider>
        </AuthProvider>
    )
}

export default App
