import { Link } from 'react-router-dom'
import { useProducts } from '../context/ProductContext'
import HeroBanner from '../components/HeroBanner'
import CategorySection from '../components/CategorySection'
import ProductRow from '../components/ProductRow'
import ProductCard from '../components/ProductCard'
import Loader from '../components/Loader'

const Home = () => {
    const { products, loading, error } = useProducts()

    if (loading) return <Loader />

    if (error) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-red-600 mb-4">Error Loading Products</h2>
                    <p className="text-gray-600 mb-4">{error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="bg-amazon text-white px-6 py-2 rounded-md hover:bg-orange-500 transition-colors"
                    >
                        Retry
                    </button>
                </div>
            </div>
        )
    }

    const electronics = products.filter(p => p.category === 'electronics')
    const mensClothing = products.filter(p => p.category === "men's clothing")
    const womensClothing = products.filter(p => p.category === "women's clothing")
    const jewelry = products.filter(p => p.category === 'jewelery')

    const dealsProducts = products.slice(0, 4)

    return (
        <div>
            {/* Hero Banner */}
            <HeroBanner />

            {/* Category Section */}
            <CategorySection />

            <div className="max-w-7xl mx-auto px-4 py-8">
                {/* Deals Section */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                    <h2 className="text-3xl font-bold text-gray-800 mb-6">Today's Deals</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                        {dealsProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>

                {/* Product Rows */}
                {electronics.length > 0 && (
                    <ProductRow title="Electronics" products={electronics} />
                )}

                {mensClothing.length > 0 && (
                    <ProductRow title="Men's Fashion" products={mensClothing} />
                )}

                {womensClothing.length > 0 && (
                    <ProductRow title="Women's Fashion" products={womensClothing} />
                )}

                {jewelry.length > 0 && (
                    <ProductRow title="Jewelry & Accessories" products={jewelry} />
                )}

                {/* All Products Grid */}
                <div className="mt-12">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">
                        All Products ({products.length})
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {products.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
