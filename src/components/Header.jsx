import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useSearch } from '../context/SearchContext'

const Header = () => {
    const { user, logout } = useAuth()
    const { getCartCount } = useCart()
    const { searchQuery, setSearchQuery } = useSearch()
    const navigate = useNavigate()

    const handleSearch = (e) => {
        e.preventDefault()
        if (searchQuery.trim()) {
            navigate(`/search`)
        }
    }

    return (
        <nav className="bg-amazon-dark text-white sticky top-0 z-50">
            {/* Top Row */}
            <div className="max-w-[1500px] mx-auto px-4 py-2 flex items-center justify-between gap-4">
                {/* Logo */}
                <Link to="/" className="flex items-center hover:outline hover:outline-1 hover:outline-white p-1 rounded-sm">
                    <div className="text-2xl font-bold">
                        <span>amazon</span>
                        <span className="text-amazon">.clone</span>
                    </div>
                </Link>

                {/* Location (Hidden on mobile) */}
                <div className="hidden md:flex items-center hover:outline hover:outline-1 hover:outline-white p-1 rounded-sm cursor-pointer">
                    <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <div className="text-xs leading-tight">
                        <p className="text-gray-300">Deliver to</p>
                        <p className="font-bold">{user ? user.name.split(' ')[0] : 'Guest'}</p>
                    </div>
                </div>

                {/* Search Bar - Desktop */}
                <form onSubmit={handleSearch} className="hidden md:flex flex-grow h-10 rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-amazon">
                    <div className="bg-gray-100 px-3 flex items-center text-gray-600 border-r border-gray-300 cursor-pointer hover:bg-gray-200 text-xs">
                        All
                    </div>
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="flex-grow px-3 text-black focus:outline-none"
                        placeholder="Search Amazon Clone"
                    />
                    <button type="submit" className="bg-amazon hover:bg-orange-500 px-4 flex items-center justify-center transition-colors">
                        <svg className="w-5 h-5 text-amazon-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </button>
                </form>

                {/* Account & Lists */}
                <div className="hover:outline hover:outline-1 hover:outline-white p-1 rounded-sm cursor-pointer relative group">
                    <div className="text-xs leading-tight">
                        <p className="text-gray-300">Hello, {user ? user.name : 'Sign in'}</p>
                        <p className="font-bold">Account & Lists</p>
                    </div>
                    {/* Dropdown Menu */}
                    <div className="absolute top-full right-0 w-48 bg-white text-black shadow-lg rounded-md hidden group-hover:block transition-all z-10 p-2">
                        {user ? (
                            <button onClick={logout} className="w-full text-left px-4 py-2 hover:bg-gray-100">Sign Out</button>
                        ) : (
                            <Link to="/login" className="block text-center bg-amazon hover:bg-orange-400 py-1 rounded-sm font-bold mt-2">Sign in</Link>
                        )}
                        <div className="border-t mt-2 pt-2">
                            <Link to="/register" className="block px-4 py-1 hover:text-amazon text-xs">Start here</Link>
                        </div>
                    </div>
                </div>

                {/* Returns & Orders */}
                <div className="hidden sm:block hover:outline hover:outline-1 hover:outline-white p-1 rounded-sm cursor-pointer">
                    <div className="text-xs leading-tight">
                        <p className="text-gray-300">Returns</p>
                        <p className="font-bold">& Orders</p>
                    </div>
                </div>

                {/* Cart */}
                <Link to="/cart" className="flex items-end hover:outline hover:outline-1 hover:outline-white p-1 rounded-sm">
                    <div className="relative">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <span className="absolute -top-1 -right-1 bg-amazon text-amazon-dark font-bold rounded-full w-5 h-5 flex items-center justify-center text-xs">
                            {getCartCount()}
                        </span>
                    </div>
                    <span className="font-bold text-sm ml-1 mb-1 hidden sm:inline">Cart</span>
                </Link>
            </div>

            {/* Mobile Search Bar */}
            <div className="md:hidden px-4 pb-3">
                <form onSubmit={handleSearch} className="flex h-10 rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-amazon">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="flex-grow px-3 text-black focus:outline-none rounded-l-md"
                        placeholder="Search Amazon Clone"
                    />
                    <button type="submit" className="bg-amazon hover:bg-orange-500 px-4 flex items-center justify-center transition-colors rounded-r-md">
                        <svg className="w-5 h-5 text-amazon-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </button>
                </form>
            </div>

            {/* Bottom Row - Navigation Links */}
            <div className="bg-amazon-light py-2 px-4 text-sm flex items-center gap-4 overflow-x-auto whitespace-nowrap scrollbar-hide">
                <div className="flex items-center font-bold gap-1 cursor-pointer hover:text-white text-gray-200">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                    All
                </div>
                {['Today\'s Deals', 'Customer Service', 'Registry', 'Gift Cards', 'Sell'].map((item) => (
                    <div key={item} className="cursor-pointer hover:text-white text-gray-200 hover:outline hover:outline-1 hover:outline-white p-1 rounded-sm">
                        {item}
                    </div>
                ))}
            </div>
        </nav>
    )
}

export default Header
