import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Rating from './Rating'
import { motion } from 'framer-motion'

const ProductCard = ({ product }) => {
    const { addToCart, cartItems } = useCart()
    const isInCart = cartItems.some(item => item.productId === product.id)

    const handleAddToCart = (e) => {
        e.preventDefault()
        addToCart(product)
    }

    return (
        <motion.div
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 300 }}
        >
            <Link to={`/product/${product.id}`} className="block h-full bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group border border-transparent hover:border-gray-100">
                <div className="relative h-64 overflow-hidden bg-white p-6">
                    <motion.img
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.3 }}
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-contain"
                    />
                </div>

                <div className="p-4 flex flex-col h-[calc(100%-16rem)]">
                    <div className="flex-grow">
                        <h3 className="text-sm font-medium text-gray-800 line-clamp-2 mb-2 hover:text-amazon transition-colors">
                            {product.title}
                        </h3>

                        <div className="mb-2">
                            <Rating rating={product.rating?.rate || 0} count={product.rating?.count || 0} />
                        </div>

                        <div className="flex items-baseline mb-4">
                            <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                        </div>
                    </div>

                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={handleAddToCart}
                        className={`w-full py-2 px-4 rounded-md font-semibold transition-colors shadow-sm ${isInCart
                                ? 'bg-green-600 hover:bg-green-700 text-white'
                                : 'bg-amazon hover:bg-orange-500 text-white'
                            }`}
                    >
                        {isInCart ? 'Added to Cart' : 'Add to Cart'}
                    </motion.button>
                </div>
            </Link>
        </motion.div>
    )
}

export default ProductCard
