import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart()

    if (cartItems.length === 0) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-16">
                <div className="bg-white rounded-lg shadow-md p-12 text-center">
                    <svg className="w-24 h-24 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Your Cart is Empty</h2>
                    <p className="text-gray-600 mb-6">Add some products to get started!</p>
                    <Link
                        to="/"
                        className="inline-block bg-amazon text-white px-8 py-3 rounded-md font-semibold hover:bg-orange-500 transition-colors"
                    >
                        Continue Shopping
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Shopping Cart</h1>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-4">
                    {cartItems.map(item => (
                        <div key={item.productId} className="bg-white rounded-lg shadow-md p-6">
                            <div className="flex gap-6">
                                {/* Product Image */}
                                <Link to={`/product/${item.productId}`} className="flex-shrink-0">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-32 h-32 object-contain"
                                    />
                                </Link>

                                {/* Product Info */}
                                <div className="flex-1">
                                    <Link
                                        to={`/product/${item.productId}`}
                                        className="text-lg font-semibold text-gray-800 hover:text-amazon line-clamp-2 mb-2"
                                    >
                                        {item.title}
                                    </Link>

                                    <p className="text-sm text-gray-600 mb-2 capitalize">
                                        Category: {item.category}
                                    </p>

                                    <p className="text-2xl font-bold text-gray-900 mb-4">
                                        ${item.price}
                                    </p>

                                    {/* Quantity Controls */}
                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center border border-gray-300 rounded-md">
                                            <button
                                                onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                                                className="px-4 py-2 hover:bg-gray-100 transition-colors"
                                            >
                                                -
                                            </button>
                                            <span className="px-6 py-2 border-x border-gray-300 font-semibold">
                                                {item.quantity}
                                            </span>
                                            <button
                                                onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                                                className="px-4 py-2 hover:bg-gray-100 transition-colors"
                                            >
                                                +
                                            </button>
                                        </div>

                                        <button
                                            onClick={() => removeFromCart(item.productId)}
                                            className="text-red-600 hover:text-red-800 font-semibold transition-colors"
                                        >
                                            Remove
                                        </button>
                                    </div>

                                    {/* Subtotal */}
                                    <div className="mt-4">
                                        <span className="text-sm text-gray-600">Subtotal: </span>
                                        <span className="text-lg font-bold text-gray-900">
                                            ${(item.price * item.quantity).toFixed(2)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
                        <h2 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h2>

                        <div className="space-y-3 mb-6">
                            <div className="flex justify-between text-gray-600">
                                <span>Items ({cartItems.reduce((sum, item) => sum + item.quantity, 0)}):</span>
                                <span>${getCartTotal().toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Shipping:</span>
                                <span className="text-green-600 font-semibold">FREE</span>
                            </div>
                            <div className="border-t border-gray-300 pt-3">
                                <div className="flex justify-between text-xl font-bold text-gray-900">
                                    <span>Total:</span>
                                    <span className="text-red-600">${getCartTotal().toFixed(2)}</span>
                                </div>
                            </div>
                        </div>

                        <Link
                            to="/checkout"
                            className="block w-full bg-amazon hover:bg-orange-500 text-white py-3 px-6 rounded-md font-bold text-lg transition-colors mb-3 text-center"
                        >
                            Proceed to Checkout
                        </Link>

                        <Link
                            to="/"
                            className="block text-center text-amazon hover:text-orange-500 font-semibold"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Cart
