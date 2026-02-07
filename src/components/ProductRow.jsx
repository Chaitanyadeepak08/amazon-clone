import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Rating from './Rating'

const ProductRow = ({ title, products }) => {
    const { addToCart, cartItems } = useCart()

    const handleAddToCart = (e, product) => {
        e.preventDefault()
        addToCart(product)
    }

    return (
        <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">{title}</h2>
            <div className="flex overflow-x-auto space-x-4 pb-4 scrollbar-hide">
                {products.map(product => {
                    const isInCart = cartItems.some(item => item.productId === product.id)

                    return (
                        <Link
                            key={product.id}
                            to={`/product/${product.id}`}
                            className="flex-shrink-0 w-64 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group"
                        >
                            <div className="relative h-64 overflow-hidden bg-white p-4">
                                <img
                                    src={product.image}
                                    alt={product.title}
                                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>

                            <div className="p-4">
                                <h3 className="text-sm font-medium text-gray-800 line-clamp-2 h-10 mb-2">
                                    {product.title}
                                </h3>

                                <div className="mb-2">
                                    <Rating rating={product.rating?.rate || 0} count={product.rating?.count || 0} />
                                </div>

                                <div className="flex items-baseline mb-3">
                                    <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                                </div>

                                <button
                                    onClick={(e) => handleAddToCart(e, product)}
                                    className={`w-full py-2 px-4 rounded-md font-semibold transition-colors ${isInCart
                                            ? 'bg-green-600 hover:bg-green-700 text-white'
                                            : 'bg-amazon hover:bg-orange-500 text-white'
                                        }`}
                                >
                                    {isInCart ? 'Added to Cart' : 'Add to Cart'}
                                </button>
                            </div>
                        </Link>
                    )
                })}
            </div>
        </div>
    )
}

export default ProductRow
