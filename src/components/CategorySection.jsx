import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const CategorySection = () => {
    const categories = [
        { name: "electronics", label: "Electronics", icon: "💻" },
        { name: "jewelery", label: "Jewelry", icon: "💍" },
        { name: "men's clothing", label: "Men's Fashion", icon: "👕" },
        { name: "women's clothing", label: "Women's Fashion", icon: "👗" }
    ];

    return (
        <div className="bg-white py-12 shadow-sm">
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">Shop by Category</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {categories.map((category) => (
                        <Link key={category.name} to={`/category/${category.name}`}>
                            <motion.div
                                whileHover={{ scale: 1.05, y: -5 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex flex-col items-center justify-center p-8 bg-gray-50 rounded-xl hover:bg-orange-50 hover:shadow-lg cursor-pointer transition-colors border border-gray-100"
                            >
                                <div className="text-5xl mb-4 filter drop-shadow-sm">{category.icon}</div>
                                <span className="text-lg font-semibold text-gray-800">{category.label}</span>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default CategorySection
