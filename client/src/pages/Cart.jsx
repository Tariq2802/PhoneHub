
import { Link } from "react-router-dom";
import { Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

function Cart() {
    const {
        cart,
        updateQuantity,
        removeFromCart,
        cartTotal
    } = useCart();

    return (
        <main className="cart-page">

            <div className="cart-heading">
                <p className="eyebrow">YOUR SELECTION</p>
                <h1>Shopping Cart</h1>
            </div>

            {cart.length === 0 ? (

                <div className="empty-cart">
                    <ShoppingBag size={55} color="#2563eb" />

                    <h2>Your cart is empty</h2>

                    <p>Discover something amazing for your next upgrade.</p>

                    <Link to="/products" className="primary-btn">
                        Explore Smartphones
                    </Link>
                </div>

            ) : (

                <div className="cart-layout">

                    <div className="cart-items">

                        {cart.map((item) => (

                            <div
                                className="cart-item"
                                key={`${item.id}-${item.color}-${item.storage}`}
                            >

                                <img src={item.image} alt={item.name} />

                                <div className="cart-item-info">

                                    <h3>{item.name}</h3>

                                    <p>Storage: {item.storage}</p>
                                    <p>Color: {item.color}</p>

                                    <strong>
                                        ₹{item.price.toLocaleString("en-IN")}
                                    </strong>

                                    <div className="quantity-control">

                                        <button
                                            onClick={() =>
                                                updateQuantity(
                                                    item.id,
                                                    item.color,
                                                    item.storage,
                                                    item.quantity - 1
                                                )
                                            }
                                        >
                                            -
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button
                                            onClick={() =>
                                                updateQuantity(
                                                    item.id,
                                                    item.color,
                                                    item.storage,
                                                    item.quantity + 1
                                                )
                                            }
                                        >
                                            +
                                        </button>

                                    </div>

                                </div>

                                <button
                                    className="remove-btn"
                                    onClick={() =>
                                        removeFromCart(
                                            item.id,
                                            item.color,
                                            item.storage
                                        )
                                    }
                                    aria-label={`Remove ${item.name}`}
                                >
                                    <Trash2 size={19} />
                                </button>

                            </div>

                        ))}

                    </div>

                    <div className="cart-summary">

                        <h2>Order Summary</h2>

                        <div className="summary-row">
                            <span>Subtotal</span>
                            <strong>
                                ₹{cartTotal.toLocaleString("en-IN")}
                            </strong>
                        </div>

                        <div className="summary-row">
                            <span>Shipping</span>
                            <strong>Free</strong>
                        </div>

                        <div className="summary-total">
                            <span>Total</span>
                            <strong>
                                ₹{cartTotal.toLocaleString("en-IN")}
                            </strong>
                        </div>

                        <Link to="/checkout" className="primary-btn">
                            Proceed to Checkout
                        </Link>

                        <Link to="/products" className="continue-shopping">
                            Continue Shopping
                        </Link>

                    </div>

                </div>

            )}

        </main>
    );
}

export default Cart;
