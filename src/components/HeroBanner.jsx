import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'

const HeroBanner = () => {
    const [currentSlide, setCurrentSlide] = useState(0)

    const slides = [
        {
            id: 1,
            title: 'Upgrade Your Tech',
            subtitle: 'Latest gadgets and electronics at unbeatable prices',
            image: 'https://images.unsplash.com/photo-1498049342736-65db0e5c0172?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
            category: 'electronics'
        },
        {
            id: 2,
            title: 'Fashion Forward',
            subtitle: 'Discover the hottest trends for the season',
            image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
            category: "women's clothing"
        },
        {
            id: 3,
            title: 'Home Appliances',
            subtitle: 'Upgrade your home with the best electronics',
            image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
            category: 'electronics'
        }
    ]

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length)
        }, 5000)
        return () => clearInterval(timer)
    }, [slides.length])

    return (
        <div className="relative h-[500px] overflow-hidden bg-gray-900">
            <AnimatePresence mode='wait'>
                <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0"
                >
                    {/* Background Image with Overlay */}
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
                    </div>

                    {/* Content */}
                    <div className="absolute inset-0 flex items-center max-w-7xl mx-auto px-4">
                        <div className="max-w-xl text-white">
                            <motion.h2
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.2, duration: 0.5 }}
                                className="text-5xl md:text-6xl font-bold mb-4 leading-tight"
                            >
                                {slides[currentSlide].title}
                            </motion.h2>

                            <motion.p
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.4, duration: 0.5 }}
                                className="text-xl md:text-2xl mb-8 text-gray-200"
                            >
                                {slides[currentSlide].subtitle}
                            </motion.p>

                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.6, duration: 0.5 }}
                            >
                                <Link to={`/category/${slides[currentSlide].category}`}>
                                    <button className="bg-amazon hover:bg-orange-500 text-white px-8 py-3 rounded-md font-bold text-lg transition-transform hover:scale-105 active:scale-95 shadow-lg">
                                        Shop Now
                                    </button>
                                </Link>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Indicators */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3 z-10">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-amazon w-8' : 'bg-white/50 hover:bg-white'
                            }`}
                    />
                ))}
            </div>
        </div>
    )
}

export default HeroBanner
