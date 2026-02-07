import { createContext, useContext, useState, useEffect } from 'react'
import { authAPI } from '../services/api'

const AuthContext = createContext()

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider')
    }
    return context
}

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [token, setToken] = useState(() => localStorage.getItem('token'))
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const verifyToken = async () => {
            if (token) {
                try {
                    const data = await authAPI.getProfile(token)
                    if (data.success) {
                        setUser(data.user)
                    } else {
                        logout()
                    }
                } catch (error) {
                    console.error('Token verification failed:', error)
                    logout()
                }
            }
            setLoading(false)
        }
        verifyToken()
    }, [token])

    const register = async (userData) => {
        try {
            const data = await authAPI.register(userData)
            if (data.success) {
                setToken(data.token)
                setUser(data.user)
                localStorage.setItem('token', data.token)
                return { success: true }
            }
            return { success: false, error: data.message }
        } catch (error) {
            return { success: false, error: error.message }
        }
    }

    const login = async (credentials) => {
        try {
            const data = await authAPI.login(credentials)
            if (data.success) {
                setToken(data.token)
                setUser(data.user)
                localStorage.setItem('token', data.token)
                return { success: true }
            }
            return { success: false, error: data.message }
        } catch (error) {
            return { success: false, error: error.message }
        }
    }

    const logout = () => {
        setUser(null)
        setToken(null)
        localStorage.removeItem('token')
        localStorage.removeItem('cart')
    }

    const value = {
        user,
        token,
        loading,
        register,
        login,
        logout,
        isAuthenticated: !!user
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
