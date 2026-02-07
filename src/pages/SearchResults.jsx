import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useSearch } from '../context/SearchContext'
import { useProducts } from '../context/ProductContext'
import ProductCard from '../components/ProductCard'
import Loader from '../components/Loader'

const SearchResults = () => {
    const { searchQuery } = useSearch()
    const { products, loading, error } = useProducts()
    const [filteredProducts, setFilteredProducts] = useState([])

    useEffect(() => {
        if (products.length > 0) {
            const results = products.filter(product =>
                product.title.toLowerCase().includes(searchQuery.toLowerCase())
            )
            setFilteredProducts(results)
        }
    }, [searchQuery, products])

    if (loading) return <Loader />

    if (error) {
        return (
            <div className="flex justify-center items-center min-h-[50vh]">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-red-600 mb-4">Error Loading Results</h2>
                    <p className="text-gray-600 mb-4">{error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="bg-amazon hover:bg-orange-500 text-white font-bold py-2 px-4 rounded"
                    >
                        Retry
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="max-w-[1500px] mx-auto px-4 py-8">
            <div className="mb-6">
                <p className="text-sm text-gray-600 mb-2">
                    {filteredProducts.length} results for <span className="text-amazon-dark font-bold">"{searchQuery}"</span>
                </p>
                <div className="border-b border-gray-200"></div>
            </div>

            {filteredProducts.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">No results found</h2>
                    <p className="text-gray-600 mb-6">Try checking your spelling or use more general terms</p>
                    <Link to="/" className="bg-amazon hover:bg-orange-500 text-white font-bold py-2 px-6 rounded transition-colors">
                        Browse All Products
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
    )
}

export default SearchResults
