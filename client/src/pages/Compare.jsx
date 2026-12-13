import "./Compare.css";
import { Link } from "react-router-dom";
import { GitCompareArrows, X, Trash2 } from "lucide-react";
import { useCompare } from "../context/CompareContext";

function Compare() {
    const {
        compareProducts,
        removeFromCompare,
        clearCompare
    } = useCompare();

    if (compareProducts.length === 0) {
        return (
            <main className="compare-page">
                <div className="compare-empty">
                    <GitCompareArrows size={55} />
                    <h2>No Smartphones Selected</h2>
                    <p>
                        Select smartphones to compare their specifications.
                    </p>
                    <Link to="/products" className="compare-browse-btn">
                        Browse Smartphones
                    </Link>
                </div>
            </main>
        );
    }

    const specifications = [
        {
            label: "Brand",
            value: (product) => product.brand || "N/A"
        },
        {
            label: "Price",
            value: (product) =>
                `₹${product.price?.toLocaleString("en-IN") ?? "N/A"}`
        },
        {
            label: "Storage",
            value: (product) =>
                Array.isArray(product.storage)
                    ? product.storage.join(", ")
                    : product.storage || "N/A"
        },
        {
            label: "Colors",
            value: (product) =>
                Array.isArray(product.colors)
                    ? product.colors.join(", ")
                    : product.colors || "N/A"
        },
        {
            label: "Availability",
            value: (product) =>
                product.stock > 0 ? "In Stock" : "Out of Stock"
        },
        {
            label: "Description",
            value: (product) => product.description || "N/A"
        }
    ];

    return (
        <main className="compare-page">

            <div className="compare-heading">
                <p className="eyebrow">PHONEHUB COMPARISON</p>
                <h1>Compare Smartphones</h1>
                <p>Compare your selected smartphones side by side.</p>
            </div>

            <div className="compare-actions">
                <span>
                    {compareProducts.length} of 3 smartphones selected
                </span>

                <button onClick={clearCompare}>
                    <Trash2 size={16} />
                    Clear All
                </button>
            </div>

            <div className="compare-table-wrapper">
                <table className="compare-table">
                    <thead>
                        <tr>
                            <th>Specifications</th>

                            {compareProducts.map((product) => (
                                <th key={product._id}>
                                    <button
                                        className="remove-compare"
                                        onClick={() =>
                                            removeFromCompare(product._id)
                                        }
                                        aria-label={`Remove ${product.name}`}
                                    >
                                        <X size={16} />
                                    </button>

                                    <img
                                        src={product.image}
                                        alt={product.name}
                                    />

                                    <h3>{product.name}</h3>
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {specifications.map((spec) => (
                            <tr key={spec.label}>
                                <td>{spec.label}</td>

                                {compareProducts.map((product) => (
                                    <td key={product._id}>
                                        {spec.value(product)}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Link to="/products" className="compare-browse-btn">
                Add More Smartphones
            </Link>

        </main>
    );
}

export default Compare;
