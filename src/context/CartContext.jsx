import { createContext, useContext, useState, useEffect } from 'react'
import { cartAPI } from '../services/api'
import { useAuth } from './AuthContext'

const CartContext = createContext()

export const useCart = () => {
    const context = useContext(CartContext)
    if (!context) {
        throw new Error('useCart must be used within CartProvider')
    }
    return context
}

export const CartProvider = ({ children }) => {
    const { token, isAuthenticated } = useAuth()
    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem('cart')
        return savedCart ? JSON.parse(savedCart) : []
    })

    useEffect(() => {
        if (isAuthenticated && token) {
            fetchCartFromBackend()
        }
    }, [isAuthenticated, token])

    useEffect(() => {
        if (!isAuthenticated) {
            localStorage.setItem('cart', JSON.stringify(cartItems))
        }
    }, [cartItems, isAuthenticated])

    const fetchCartFromBackend = async () => {
        try {
            const backendCart = await cartAPI.getCart(token)
            setCartItems(backendCart)
        } catch (error) {
            console.error('Failed to fetch cart:', error)
        }
    }

    const syncCartWithBackend = async (updatedCart) => {
        if (isAuthenticated && token) {
            try {
                await cartAPI.updateCart(token, updatedCart)
            } catch (error) {
                console.error('Failed to sync cart:', error)
            }
        }
    }

    const addToCart = (product) => {
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.productId === product.id)
            let updatedCart
            if (existingItem) {
                updatedCart = prevItems.map(item =>
                    item.productId === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            } else {
                updatedCart = [...prevItems, {
                    productId: product.id,
                    title: product.title,
                    price: product.price,
                    image: product.image,
                    category: product.category,
                    quantity: 1
                }]
            }
            syncCartWithBackend(updatedCart)
            return updatedCart
        })
    }

    const removeFromCart = (productId) => {
        setCartItems(prevItems => {
            const updatedCart = prevItems.filter(item => item.productId !== productId)
            syncCartWithBackend(updatedCart)
            return updatedCart
        })
    }

    const updateQuantity = (productId, newQuantity) => {
        if (newQuantity < 1) {
            removeFromCart(productId)
            return
        }
        setCartItems(prevItems => {
            const updatedCart = prevItems.map(item =>
                item.productId === productId ? { ...item, quantity: newQuantity } : item
            )
            syncCartWithBackend(updatedCart)
            return updatedCart
        })
    }

    const getCartTotal = () => {
        return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0)
    }

    const getCartCount = () => {
        return cartItems.reduce((count, item) => count + item.quantity, 0)
    }

    const clearCart = async () => {
        setCartItems([])
        if (isAuthenticated && token) {
            try {
                await cartAPI.clearCart(token)
            } catch (error) {
                console.error('Failed to clear cart:', error)
            }
        }
    }

    const value = {
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        getCartTotal,
        getCartCount,
        clearCart
    }

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
