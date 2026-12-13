
import { useCart } from "../context/CartContext";
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ShoppingBag, ArrowLeft } from "lucide-react";

function ProductDetails() {
    const { addToCart } = useCart();
    const { id } = useParams();

    // Product and UI states
    const [product, setProduct] = useState(null);
    const [selectedColor, setSelectedColor] = useState("");
    const [selectedStorage, setSelectedStorage] = useState("");
    const [quantity, setQuantity] = useState(1);

    // Loading and error states
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch single product from MongoDB
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setLoading(true);
                setError("");
                setProduct(null);

                const response = await fetch(
                    `http://localhost:5000/api/products/${id}`
                );

                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(
                        data.message || "Product not found."
                    );
                }

                setProduct(data.product);

                // Set default storage and color
                setSelectedStorage(data.product.storage?.[0] || "");
                setSelectedColor(data.product.colors?.[0] || "");
                setQuantity(1);

            } catch (err) {
                console.error("Product details error:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    // Loading message
    if (loading) {
        return (
            <main className="details-page">
                <p>Loading product details...</p>
            </main>
        );
    }

    // Error message
    if (error || !product) {
        return (
            <main className="details-page">
                <h2>{error || "Product not found."}</h2>
                <Link to="/products" className="back-link">
                    <ArrowLeft size={18} />
                    Back to Smartphones
                </Link>
            </main>
        );
    }

    return (
        <main className="details-page">

            <Link to="/products" className="back-link">
                <ArrowLeft size={18} />
                Back to Smartphones
            </Link>

            <div className="details-container">

                <div className="details-image">
                    <img
                        src={product.image}
                        alt={product.name}
                    />
                </div>

                <div className="details-info">

                    <p className="eyebrow">{product.brand}</p>

                    <h1>{product.name}</h1>

                    <h2 className="details-price">
                        ₹{product.price.toLocaleString("en-IN")}
                    </h2>

                    <p className="details-description">
                        {product.description}
                    </p>

                    {/* Storage selection */}
                    <div className="option-group">
                        <h3>Choose Storage</h3>

                        <div className="option-buttons">
                            {product.storage?.map((storage) => (
                                <button
                                    key={storage}
                                    className={
                                        selectedStorage === storage
                                            ? "option active"
                                            : "option"
                                    }
                                    onClick={() => setSelectedStorage(storage)}
                                >
                                    {storage}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Color selection */}
                    <div className="option-group">
                        <h3>Choose Color</h3>

                        <div className="option-buttons">
                            {product.colors?.map((color) => (
                                <button
                                    key={color}
                                    className={
                                        selectedColor === color
                                            ? "option active"
                                            : "option"
                                    }
                                    onClick={() => setSelectedColor(color)}
                                >
                                    {color}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Quantity selection */}
                    <div className="option-group">
                        <h3>Quantity</h3>

                        <div className="quantity-control">

                            <button
                                onClick={() =>
                                    setQuantity(Math.max(1, quantity - 1))
                                }
                                disabled={quantity <= 1}
                            >
                                -
                            </button>

                            <span>{quantity}</span>

                            <button
                                onClick={() =>
                                    setQuantity(
                                        Math.min(product.stock, quantity + 1)
                                    )
                                }
                                disabled={quantity >= product.stock}
                            >
                                +
                            </button>

                        </div>
                    </div>

                    {/* Stock information */}
                    <p>
                        {product.stock > 0
                            ? `${product.stock} items available`
                            : "Out of stock"}
                    </p>

                    {/* Add to Cart */}
                    <button
                        className="primary-btn details-cart-btn"
                        disabled={
                            !selectedColor ||
                            !selectedStorage ||
                            product.stock <= 0
                        }
                        onClick={() => {
                            addToCart({
                                id: product._id,
                                name: product.name,
                                brand: product.brand,
                                price: product.price,
                                image: product.image,
                                color: selectedColor,
                                storage: selectedStorage,
                                quantity: quantity
                            });

                            alert("Product added to cart!");
                        }}
                    >
                        <ShoppingBag size={18} />
                        Add to Cart
                    </button>

                    {(!selectedColor || !selectedStorage) && (
                        <p className="selection-note">
                            Please select storage and color before adding to cart.
                        </p>
                    )}

                </div>

            </div>

        </main>
    );
}

export default ProductDetails;
