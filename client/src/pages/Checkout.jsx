
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { ShoppingBag, ArrowLeft } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Checkout() {
    const { cart, cartTotal, clearCart } = useCart();

    const { user } = useAuth();

    const navigate = useNavigate();

    const [customer, setCustomer] = useState({
        name: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        pincode: ""
    });

    const [paymentMethod, setPaymentMethod] = useState("COD");

    const handleChange = (e) => {
        setCustomer({
            ...customer,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = await user.getIdToken();
            const orderData = {
                customer: {
                    name: customer.name,
                    email: customer.email,
                    phone: customer.phone
                },

                shippingAddress: {
                    address: customer.address,
                    city: customer.city,
                    state: customer.state,
                    pincode: customer.pincode
                },

                items: cart.map((item) => ({
                    id: item.id,
                    color: item.color,
                    storage: item.storage,
                    quantity: item.quantity
                })),

                paymentMethod
            };

            const response = await fetch(
                "http://localhost:5000/api/orders",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify(orderData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Order placement failed.");
            }

            // Clear cart only after successful order placement
            console.log("Saved Order:", data.order);

            clearCart();

            navigate("/order-success", {
                state: {
                    order: data.order
                }
            });

        } catch (error) {
            console.error("Checkout error:", error);
            alert(error.message);
        }
    };

    if (cart.length === 0) {
        return (
            <main className="checkout-page">
                <h2>Your cart is empty.</h2>
                <Link to="/products">Continue Shopping</Link>
            </main>
        );
    }

    return (
        <main className="checkout-page">

            <Link to="/cart" className="back-link">
                <ArrowLeft size={18} /> Back to Cart
            </Link>

            <div className="checkout-heading">
                <p className="eyebrow">COMPLETE YOUR PURCHASE</p>
                <h1>Checkout</h1>
                <p>Enter your details to place your order.</p>
            </div>

            <div className="checkout-container">

                {/* Customer Information */}
                <form
                    className="checkout-form"
                    onSubmit={handleSubmit}
                >
                    <section className="checkout-section">
                        <h2>Customer Information</h2>

                        <label>Full Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your full name"
                            value={customer.name}
                            onChange={handleChange}
                            required
                        />

                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={customer.email}
                            onChange={handleChange}
                            required
                        />

                        <label>Phone Number</label>
                        <input
                            type="tel"
                            name="phone"
                            placeholder="Enter your phone number"
                            value={customer.phone}
                            onChange={handleChange}
                            pattern="[0-9]{10}"
                            title="Enter a 10-digit phone number"
                            required
                        />
                    </section>

                    {/* Shipping Address */}
                    <section className="checkout-section">
                        <h2>Shipping Address</h2>

                        <label>Full Address</label>
                        <textarea
                            name="address"
                            placeholder="House number, street, area"
                            value={customer.address}
                            onChange={handleChange}
                            required
                        />

                        <label>City</label>
                        <input
                            type="text"
                            name="city"
                            placeholder="Enter your city"
                            value={customer.city}
                            onChange={handleChange}
                            required
                        />

                        <label>State</label>
                        <input
                            type="text"
                            name="state"
                            placeholder="Enter your state"
                            value={customer.state}
                            onChange={handleChange}
                            required
                        />

                        <label>PIN Code</label>
                        <input
                            type="text"
                            name="pincode"
                            placeholder="Enter 6-digit PIN code"
                            value={customer.pincode}
                            onChange={handleChange}
                            pattern="[0-9]{6}"
                            title="Enter a 6-digit PIN code"
                            required
                        />
                    </section>

                    {/* Payment Method */}
                    <section className="checkout-section">
                        <h2>Payment Method</h2>

                        <label className="payment-option">
                            <input
                                type="radio"
                                name="payment"
                                value="COD"
                                checked={paymentMethod === "COD"}
                                onChange={(e) =>
                                    setPaymentMethod(e.target.value)
                                }
                            />

                            <span>
                                <strong>Cash on Delivery</strong>
                                <small>Pay when your order arrives.</small>
                            </span>
                        </label>
                    </section>

                    <button
                        type="submit"
                        className="primary-btn place-order-btn"
                    >
                        <ShoppingBag size={18} />
                        Place Order
                    </button>

                </form>

                {/* Order Summary */}
                <aside className="checkout-summary">
                    <h2>Order Summary</h2>

                    {cart.map((item, index) => (
                        <div
                            className="checkout-product"
                            key={`${item.id}-${item.color}-${item.storage}-${index}`}
                        >
                            <img src={item.image} alt={item.name} />

                            <div>
                                <h3>{item.name}</h3>
                                <p>{item.storage} · {item.color}</p>
                                <p>Quantity: {item.quantity}</p>
                                <strong>
                                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                                </strong>
                            </div>
                        </div>
                    ))}

                    <div className="summary-row">
                        <span>Subtotal</span>
                        <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
                    </div>

                    <div className="summary-row">
                        <span>Shipping</span>
                        <strong>Free</strong>
                    </div>

                    <div className="summary-total">
                        <span>Total</span>
                        <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
                    </div>

                    <p className="cod-note">
                        You will pay the total amount when your order is delivered.
                    </p>
                </aside>

            </div>
        </main>
    );
}

export default Checkout;
