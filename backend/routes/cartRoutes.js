const router = require('express').Router();
const Cart = require('../models/Cart');
const auth = require('../middleware/auth');

// POST /carts - Add item to cart (Protected)
router.post('/', auth, async (req, res) => {
    try {
        const cartItem = new Cart({
            userId: req.user._id, 
            itemId: req.body.itemId
        });
        await cartItem.save();
        res.json({ message: "Item added to cart", cartItem });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// GET /carts - List all cart items for the logged-in user (Protected)
router.get('/', auth, async (req, res) => {
    try {
        const userCart = await Cart.find({ userId: req.user._id }).populate('itemId');
        res.json(userCart);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;