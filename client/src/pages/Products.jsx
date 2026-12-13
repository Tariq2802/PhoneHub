
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Search, ShoppingBag, GitCompareArrows } from "lucide-react";
import { useCompare } from "../context/CompareContext";

function Products() {

    const {
        compareProducts,
        toggleCompare,
        isInCompare
    } = useCompare();
    // Store products received from the backend
    const [products, setProducts] = useState([]);

    // Search, filter and sorting states
    const [search, setSearch] = useState("");
    const [brand, setBrand] = useState("All");
    const [sort, setSort] = useState("default");

    // Loading and error states
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch products from MongoDB through backend API
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    "http://localhost:5000/api/products"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch products.");
                }

                const data = await response.json();

                if (data.success) {
                    setProducts(data.products);
                } else {
                    throw new Error("Could not load products.");
                }

            } catch (err) {
                console.error("Product fetching error:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // Search, brand filter and sorting
    const filteredProducts = products
        .filter((product) =>
            product.name.toLowerCase().includes(search.toLowerCase())
        )
        .filter((product) =>
            brand === "All" || product.brand === brand
        )
        .sort((a, b) => {
            if (sort === "low") return a.price - b.price;
            if (sort === "high") return b.price - a.price;

            return a.name.localeCompare(b.name);
        });

    return (
        <main className="products-page">

            <div className="products-heading">
                <p className="eyebrow">EXPLORE OUR COLLECTION</p>
                <h1>Find Your Perfect Phone.</h1>
                <p>Discover smartphones designed for your lifestyle.</p>
            </div>

            <div className="products-toolbar">

                <div className="search-box">
                    <Search size={19} />

                    <input
                        type="text"
                        placeholder="Search smartphones..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <select
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                >
                    <option value="All">All Brands</option>
                    <option value="Samsung">Samsung</option>
                    <option value="Apple">Apple</option>
                    <option value="Google">Google</option>
                    <option value="OnePlus">OnePlus</option>
                </select>

                <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                >
                    <option value="default">Default Sorting</option>
                    <option value="low">Price: Low to High</option>
                    <option value="high">Price: High to Low</option>
                </select>

            </div>

            {/* Loading message */}
            {loading && (
                <p className="no-products">
                    Loading smartphones...
                </p>
            )}

            {/* Error message */}
            {!loading && error && (
                <p className="no-products">
                    {error}
                </p>
            )}

            {/* Product results */}
            {!loading && !error && (
                <>
                    <p className="results-count">
                        Showing {filteredProducts.length} smartphones
                    </p>

                    <div className="product-grid">

                        {filteredProducts.map((product) => (
                            <div
                                className="product-card"
                                key={product._id}
                            >

                                <div className="product-image">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                    />
                                </div>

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

                                        <button className="cart-btn">
                                            <ShoppingBag size={18} />
                                        </button>

                                    </div>

                                    <button
                                        className={`compare-btn ${isInCompare(product._id) ? "selected" : ""
                                            }`}
                                        onClick={() => toggleCompare(product)}
                                    >
                                        <GitCompareArrows size={16} />

                                        {isInCompare(product._id)
                                            ? "Added to Compare"
                                            : "Add to Compare"}
                                    </button>
                                </div>

                            </div>
                        ))}

                    </div>

                    {filteredProducts.length === 0 && (
                        <p className="no-products">
                            No smartphones found. Try another search.
                        </p>
                    )}
                </>
            )}

        </main>
    );
}

export default Products;
