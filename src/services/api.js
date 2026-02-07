const API_URL = 'http://localhost:5000/api'

const handleResponse = async (response) => {
    const data = await response.json()
    if (!response.ok) {
        throw new Error(data.message || 'Something went wrong')
    }
    return data
}

export const authAPI = {
    register: async (userData) => {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        })
        return handleResponse(response)
    },

    login: async (credentials) => {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials)
        })
        return handleResponse(response)
    },

    getProfile: async (token) => {
        const response = await fetch(`${API_URL}/auth/profile`, {
            headers: { 'Authorization': `Bearer ${token}` }
        })
        return handleResponse(response)
    }
}

export const cartAPI = {
    getCart: async (token) => {
        const response = await fetch(`${API_URL}/cart`, {
            headers: { 'Authorization': `Bearer ${token}` }
        })
        return handleResponse(response)
    },

    updateCart: async (token, cart) => {
        const response = await fetch(`${API_URL}/cart`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ cart })
        })
        return handleResponse(response)
    },

    clearCart: async (token) => {
        const response = await fetch(`${API_URL}/cart`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        })
        return handleResponse(response)
    }
}

export const orderAPI = {
    createOrder: async (token, orderData) => {
        const response = await fetch(`${API_URL}/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(orderData)
        })
        return handleResponse(response)
    },

    getUserOrders: async (token) => {
        const response = await fetch(`${API_URL}/orders`, {
            headers: { 'Authorization': `Bearer ${token}` }
        })
        return handleResponse(response)
    },

    getOrderById: async (token, orderId) => {
        const response = await fetch(`${API_URL}/orders/${orderId}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        })
        return handleResponse(response)
    }
}
