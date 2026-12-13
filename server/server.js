const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

connectDB();

// Test API route
app.get("/", (req, res) => {
    res.send("Welcome to PhoneHub API!");
});

// Health check route
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "PhoneHub backend is running successfully!"
    });
});

// Server port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`PhoneHub server running on port ${PORT}`);
});
