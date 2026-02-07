import User from '../models/User.js'

export const getCart = async (req, res) => {
    try {
        const user = await User.findById(req.user._id)
        res.json(user.cart || [])
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const updateCart = async (req, res) => {
    try {
        const { cart } = req.body
        const user = await User.findById(req.user._id)

        if (user) {
            user.cart = cart
            await user.save()
            res.json(user.cart)
        } else {
            res.status(404).json({ message: 'User not found' })
        }
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const clearCart = async (req, res) => {
    try {
        const user = await User.findById(req.user._id)

        if (user) {
            user.cart = []
            await user.save()
            res.json({ message: 'Cart cleared' })
        } else {
            res.status(404).json({ message: 'User not found' })
        }
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
