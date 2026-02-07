import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Rating from '../components/Rating'
import Loader from '../components/Loader'

const ProductDetails = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const { addToCart, cartItems } = useCart()
    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const isInCart = cartItems.some(item => item.id === parseInt(id))

    useEffect(() => {
        fetchProduct()
    }, [id])

    const fetchProduct = async () => {
        try {
            setLoading(true)
            const response = await fetch(`https://fakestoreapi.com/products/${id}`)
            if (!response.ok) {
                throw new Error('Product not found')
            }
            const data = await response.json()
            setProduct(data)
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    const handleAddToCart = () => {
        addToCart(product)
    }

    if (loading) return <Loader />

    if (error) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-red-600 mb-4">Error</h2>
                    <p className="text-gray-600 mb-4">{error}</p>
                    <button
                        onClick={() => navigate('/')}
                        className="bg-amazon text-white px-6 py-2 rounded-md hover:bg-orange-500 transition-colors"
                    >
                        Back to Home
                    </button>
                </div>
            </div>
        )
    }

    if (!product) return null

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <button
                onClick={() => navigate(-1)}
                className="flex items-center text-amazon hover:text-orange-500 mb-6 font-semibold"
            >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back
            </button>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="grid md:grid-cols-2 gap-8 p-8">
                    {/* Product Image */}
                    <div className="flex items-center justify-center bg-white p-8">
                        <img
                            src={product.image}
                            alt={product.title}
                            className="max-h-96 object-contain"
                        />
                    </div>

                    {/* Product Info */}
                    <div className="flex flex-col">
                        <h1 className="text-3xl font-bold text-gray-900 mb-4">
                            {product.title}
                        </h1>

                        <div className="mb-4">
                            <Rating rating={product.rating?.rate || 0} count={product.rating?.count || 0} />
                        </div>

                        <div className="border-t border-b border-gray-200 py-4 mb-4">
                            <div className="flex items-baseline mb-2">
                                <span className="text-sm text-gray-600 mr-2">Price:</span>
                                <span className="text-4xl font-bold text-red-600">${product.price}</span>
                            </div>
                        </div>

                        <div className="mb-6">
                            <h3 className="text-lg font-semibold mb-2">About this item</h3>
                            <p className="text-gray-700 leading-relaxed">{product.description}</p>
                        </div>

                        <div className="mb-6">
                            <div className="inline-block bg-gray-100 px-4 py-2 rounded-md">
                                <span className="text-sm font-semibold text-gray-700">Category: </span>
                                <span className="text-sm text-gray-600 capitalize">{product.category}</span>
                            </div>
                        </div>

                        <div className="mt-auto space-y-3">
                            <button
                                onClick={handleAddToCart}
                                className={`w-full py-3 px-6 rounded-md font-bold text-lg transition-colors ${isInCart
                                        ? 'bg-green-600 hover:bg-green-700 text-white'
                                        : 'bg-amazon hover:bg-orange-500 text-white'
                                    }`}
                            >
                                {isInCart ? '✓ Added to Cart' : 'Add to Cart'}
                            </button>

                            <button
                                onClick={() => {
                                    addToCart(product)
                                    navigate('/cart')
                                }}
                                className="w-full bg-orange-400 hover:bg-orange-500 text-white py-3 px-6 rounded-md font-bold text-lg transition-colors"
                            >
                                Buy Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductDetails
