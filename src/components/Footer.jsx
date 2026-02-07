const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return (
        <footer className="bg-amazon-dark text-white mt-auto">
            {/* Back to Top */}
            <div
                onClick={scrollToTop}
                className="bg-amazon-light hover:bg-gray-700 text-center py-4 cursor-pointer transition-colors"
            >
                <span className="text-sm font-semibold">Back to top</span>
            </div>

            {/* Footer Links */}
            <div className="bg-amazon-dark py-10">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Get to Know Us */}
                        <div>
                            <h3 className="font-bold text-lg mb-4">Get to Know Us</h3>
                            <ul className="space-y-2">
                                <li><a href="#" className="text-gray-300 hover:underline text-sm">About Us</a></li>
                                <li><a href="#" className="text-gray-300 hover:underline text-sm">Careers</a></li>
                                <li><a href="#" className="text-gray-300 hover:underline text-sm">Press Releases</a></li>
                                <li><a href="#" className="text-gray-300 hover:underline text-sm">Amazon Science</a></li>
                            </ul>
                        </div>

                        {/* Connect With Us */}
                        <div>
                            <h3 className="font-bold text-lg mb-4">Connect With Us</h3>
                            <ul className="space-y-2">
                                <li><a href="#" className="text-gray-300 hover:underline text-sm">Facebook</a></li>
                                <li><a href="#" className="text-gray-300 hover:underline text-sm">Twitter</a></li>
                                <li><a href="#" className="text-gray-300 hover:underline text-sm">Instagram</a></li>
                            </ul>
                        </div>

                        {/* Make Money With Us */}
                        <div>
                            <h3 className="font-bold text-lg mb-4">Make Money With Us</h3>
                            <ul className="space-y-2">
                                <li><a href="#" className="text-gray-300 hover:underline text-sm">Sell on Amazon</a></li>
                                <li><a href="#" className="text-gray-300 hover:underline text-sm">Become an Affiliate</a></li>
                                <li><a href="#" className="text-gray-300 hover:underline text-sm">Advertise Your Products</a></li>
                                <li><a href="#" className="text-gray-300 hover:underline text-sm">Self-Publish with Us</a></li>
                            </ul>
                        </div>

                        {/* Help */}
                        <div>
                            <h3 className="font-bold text-lg mb-4">Let Us Help You</h3>
                            <ul className="space-y-2">
                                <li><a href="#" className="text-gray-300 hover:underline text-sm">Your Account</a></li>
                                <li><a href="#" className="text-gray-300 hover:underline text-sm">Your Orders</a></li>
                                <li><a href="#" className="text-gray-300 hover:underline text-sm">Shipping Rates & Policies</a></li>
                                <li><a href="#" className="text-gray-300 hover:underline text-sm">Returns & Replacements</a></li>
                                <li><a href="#" className="text-gray-300 hover:underline text-sm">Help</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="bg-amazon-dark border-t border-gray-700 py-6">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row items-center justify-between">
                        <div className="text-2xl font-bold mb-4 md:mb-0">
                            <span className="text-white">amazon</span>
                            <span className="text-amazon">.clone</span>
                        </div>
                        <div className="text-sm text-gray-400">
                            © 2026 Amazon Clone. All rights reserved.
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
