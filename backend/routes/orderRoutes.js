const router = require('express').Router();
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const auth = require('../middleware/auth');

// POST /orders - Convert cart to order (Protected)
router.post('/', auth, async (req, res) => {
    try {
        // 1. Check if user has items in cart
        const cartItems = await Cart.find({ userId: req.user._id });
        if (cartItems.length === 0) return res.status(400).json({ error: "Cart is empty" });

        // 2. Create the order
        const newOrder = new Order({
            userId: req.user._id
        });
        await newOrder.save();

        // 3. Clear the cart for this user
        await Cart.deleteMany({ userId: req.user._id });

        res.json({ message: "Order successful", orderId: newOrder._id });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /orders - List all orders for the user (Protected)
router.get('/', auth, async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.user._id });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;