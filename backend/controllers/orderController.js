import Order from '../models/Order.js'
import User from '../models/User.js'

export const createOrder = async (req, res) => {
    try {
        const { items, totalAmount, shippingAddress, paymentMethod } = req.body

        if (!items || items.length === 0) {
            return res.status(400).json({ message: 'No order items' })
        }

        const order = await Order.create({
            user: req.user._id,
            items,
            totalAmount,
            shippingAddress,
            paymentMethod
        })

        const user = await User.findById(req.user._id)
        user.cart = []
        await user.save()

        res.status(201).json(order)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const getUserOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 })
        res.json(orders)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id).populate('user', 'name email')

        if (order) {
            if (order.user._id.toString() === req.user._id.toString()) {
                res.json(order)
            } else {
                res.status(401).json({ message: 'Not authorized to view this order' })
            }
        } else {
            res.status(404).json({ message: 'Order not found' })
        }
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
