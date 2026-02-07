import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRE
    })
}

export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body

        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: 'Please provide all fields' })
        }

        const userExists = await User.findOne({ email })

        if (userExists) {
            return res.status(400).json({ success: false, message: 'User already exists' })
        }

        const user = await User.create({
            name,
            email,
            password
        })

        if (user) {
            res.status(201).json({
                success: true,
                token: generateToken(user._id),
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email
                }
            })
        } else {
            res.status(400).json({ success: false, message: 'Invalid user data' })
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Please provide email and password' })
        }

        const user = await User.findOne({ email }).select('+password')

        if (user && (await user.matchPassword(password))) {
            res.json({
                success: true,
                token: generateToken(user._id),
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email
                }
            })
        } else {
            res.status(401).json({ success: false, message: 'Invalid email or password' })
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}

export const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id)

        if (user) {
            res.json({
                success: true,
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    cart: user.cart
                }
            })
        } else {
            res.status(404).json({ success: false, message: 'User not found' })
        }
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
