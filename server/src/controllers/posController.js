const Product = require('../models/Product');

exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.processSale = async (req, res) => {
    const { cartItems } = req.body; // Array of { productId, quantity }

    if (!cartItems || cartItems.length === 0) {
        return res.status(400).json({ message: 'No items in cart' });
    }

    try {
        // In a real app, use a transaction (MongoDB Sessions)
        for (const item of cartItems) {
            const product = await Product.findById(item.productId);
            if (!product) {
                return res.status(404).json({ message: `Product not found: ${item.productId}` });
            }
            if (product.stockQuantity < item.quantity) {
                return res.status(400).json({ message: `Insufficient stock for ${product.name}` });
            }
            product.stockQuantity -= item.quantity;
            await product.save();
        }

        res.json({ message: 'Sale processed successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error processing sale' });
    }
};
