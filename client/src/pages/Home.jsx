
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import {
    ArrowRight,
    Smartphone,
    Headphones,
    Watch,
    ShoppingBag
} from "lucide-react";

function Home() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch products from MongoDB
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);

                const response = await fetch(
                    "http://localhost:5000/api/products"
                );

                if (!response.ok) {
                    throw new Error("Failed to load products.");
                }

                const data = await response.json();

                if (data.success) {
                    setProducts(data.products);
                } else {
                    throw new Error("Could not load products.");
                }

            } catch (err) {
                console.error("Home product error:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // Show featured products first.
    // If none are marked as featured, show the first four products.
    const displayedProducts = [
        ...products.filter((product) => product.isFeatured),
        ...products.filter((product) => !product.isFeatured)
    ].slice(0, 4);

    return (
        <main>

            {/* Hero Section */}
            <section className="hero">

                <div className="hero-content">
                    <p className="eyebrow">WELCOME TO PHONEHUB</p>

                    <h1>
                        Upgrade Your <span>World.</span>
                    </h1>

                    <p className="hero-description">
                        Discover the latest smartphones with powerful
                        performance, innovative features and stunning design.
                    </p>

                    <Link to="/products" className="primary-btn">
                        Shop Now <ArrowRight size={18} />
                    </Link>

                    <p className="hero-note">
                        Discover technology. Experience innovation.
                    </p>
                </div>

                <div className="hero-image">
                    <img
                        src="/images/home image.png"
                        alt="home image"
                    />
                </div>

            </section>

            {/* Featured Products */}
            <section className="featured">

                <div className="section-heading">
                    <div>
                        <p className="eyebrow">HANDPICKED FOR YOU</p>
                        <h2>Featured Smartphones</h2>
                    </div>

                    <Link to="/products" className="view-all">
                        View All <ArrowRight size={16} />
                    </Link>
                </div>

                {/* Loading */}
                {loading && (
                    <p className="no-products">
                        Loading featured smartphones...
                    </p>
                )}

                {/* Error */}
                {!loading && error && (
                    <p className="no-products">{error}</p>
                )}

                {/* Product Cards */}
                {!loading && !error && (
                    <div className="product-grid">

                        {displayedProducts.map((product) => (
                            <div
                                className="product-card"
                                key={product._id}
                            >

                                <Link
                                    to={`/products/${product._id}`}
                                    className="product-image"
                                >
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                    />
                                </Link>

                                <div className="product-info">

                                    <p className="product-description">
                                        {product.brand}
                                    </p>

                                    <Link
                                        to={`/products/${product._id}`}
                                        className="product-name"
                                    >
                                        <h3>{product.name}</h3>
                                    </Link>

                                    <div className="product-bottom">

                                        <span className="product-price">
                                            ₹{product.price.toLocaleString("en-IN")}
                                        </span>

                                        <Link
                                            to={`/products/${product._id}`}
                                            className="cart-btn"
                                            aria-label={`View ${product.name}`}
                                        >
                                            <ShoppingBag size={18} />
                                        </Link>

                                    </div>

                                </div>

                            </div>
                        ))}

                    </div>
                )}

                {!loading && !error && displayedProducts.length === 0 && (
                    <p className="no-products">
                        No smartphones available right now.
                    </p>
                )}

            </section>

        </main>
    );
}

export default Home;
