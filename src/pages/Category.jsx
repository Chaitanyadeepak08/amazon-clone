import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useProducts } from '../context/ProductContext'
import ProductCard from '../components/ProductCard'
import Loader from '../components/Loader'
import { motion } from 'framer-motion'

const Category = () => {
    const { name } = useParams()
    const { products, loading, error } = useProducts()
    const [filteredProducts, setFilteredProducts] = useState([])

    useEffect(() => {
        if (products.length > 0) {
            const selectedCategory = decodeURIComponent(name).trim().toLowerCase()
            const filtered = products.filter(product =>
                product.category.toLowerCase() === selectedCategory
            )
            setFilteredProducts(filtered)
        }
    }, [name, products])

    if (loading) return <Loader />

    if (error) {
        return (
            <div className="flex justify-center items-center min-h-[50vh]">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-red-600 mb-4">Error Loading Category</h2>
                    <p className="text-gray-600 mb-4">{error}</p>
                    <Link to="/" className="text-amazon hover:underline">Return Home</Link>
                </div>
            </div>
        )
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="mb-8">
                <div className="flex items-center text-sm text-gray-500 mb-4">
                    <Link to="/" className="hover:text-amazon">Home</Link>
                    <span className="mx-2">/</span>
                    <span className="capitalize text-gray-900 font-semibold">{decodeURIComponent(name)}</span>
                </div>
                <h1 className="text-3xl font-bold text-gray-900 capitalize mb-2">{decodeURIComponent(name)}</h1>
                <p className="text-gray-600">{filteredProducts.length} results found</p>
            </div>

            {filteredProducts.length === 0 ? (
                <div className="text-center py-12">
                    <h2 className="text-xl text-gray-600">No products found in this category.</h2>
                    <Link to="/" className="text-amazon hover:underline mt-4 inline-block">Browse all products</Link>
                </div>
            ) : (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
                >
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </motion.div>
            )}
        </div>
    )
}

export default Category
