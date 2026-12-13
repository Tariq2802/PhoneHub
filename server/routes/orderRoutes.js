
const express = require("express");
const router = express.Router();

const Order = require("../models/Orders");
const Product = require("../models/Product");

const verifyFirebaseToken = require("../middleware/authMiddleware");

// POST: Place a new order
router.post("/", verifyFirebaseToken, async (req, res) => {
    try {
        const {
            customer,
            shippingAddress,
            items,
            paymentMethod
        } = req.body;

        // Check required customer information
        if (
            !customer?.name ||
            !customer?.email ||
            !customer?.phone ||
            !shippingAddress?.address ||
            !shippingAddress?.city ||
            !shippingAddress?.state ||
            !shippingAddress?.pincode
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all customer and shipping details."
            });
        }

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Your order must contain at least one product."
            });
        }

        if (paymentMethod !== "COD") {
            return res.status(400).json({
                success: false,
                message: "Invalid payment method."
            });
        }

        // Get product information from MongoDB
        const orderItems = [];
        let totalAmount = 0;

        for (const item of items) {
            const product = await Product.findById(item.id);

            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: `Product not found: ${item.name}`
                });
            }

            const quantity = Number(item.quantity);

            if (!Number.isInteger(quantity) || quantity < 1) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid product quantity."
                });
            }

            if (quantity > product.stock) {
                return res.status(400).json({
                    success: false,
                    message: `${product.name} has insufficient stock.`
                });
            }

            if (
                !product.colors.includes(item.color) ||
                !product.storage.includes(item.storage)
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid product color or storage selection."
                });
            }

            orderItems.push({
                productId: product._id,
                name: product.name,
                brand: product.brand,
                image: product.image,
                price: product.price,
                color: item.color,
                storage: item.storage,
                quantity
            });

            totalAmount += product.price * quantity;
        }

        // Save order in MongoDB
        const order = await Order.create({
            userId: req.user.uid,
            customer,
            shippingAddress,
            items: orderItems,
            paymentMethod,
            totalAmount
        });

        res.status(201).json({
            success: true,
            message: "Order placed successfully!",
            order
        });

    } catch (error) {
        console.error("Order placement error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to place order.",
            error: error.message
        });
    }
});


// Get orders belonging to the logged-in customer
router.get("/my-orders", verifyFirebaseToken, async (req, res) => {
    try {
        const orders = await Order.find({
            userId: req.user.uid
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: orders.length,
            orders
        });

    } catch (error) {
        console.error("Fetch orders error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to fetch your orders."
        });
    }
});


module.exports = router;
