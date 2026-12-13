
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function MyOrders() {
    const { user } = useAuth();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                setLoading(true);
                setError("");

                const token = await user.getIdToken();

                const response = await fetch(
                    "http://localhost:5000/api/orders/my-orders",
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Unable to fetch orders."
                    );
                }

                setOrders(data.orders);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchOrders();
        }
    }, [user]);

    if (loading) {
        return <div className="orders-message">Loading your orders...</div>;
    }

    if (error) {
        return <div className="orders-message">{error}</div>;
    }

    return (
        <main className="my-orders-page">
            <div className="orders-container">

                <div className="orders-heading">
                    <div>
                        <h1>My Orders</h1>
                        <p>Track and manage your PhoneHub purchases.</p>
                    </div>

                    <Link to="/products" className="shop-more-btn">
                        Continue Shopping
                    </Link>
                </div>

                {orders.length === 0 ? (
                    <div className="empty-orders">
                        <h2>No orders yet</h2>
                        <p>Your purchases will appear here.</p>

                        <Link to="/products">
                            Explore Smartphones
                        </Link>
                    </div>
                ) : (
                    <div className="orders-list">

                        {orders.map((order) => (
                            <div className="order-card" key={order._id}>

                                <div className="order-card-header">
                                    <div>
                                        <span>Order ID</span>
                                        <strong>{order._id}</strong>
                                    </div>

                                    <span className={`order-status ${order.orderStatus?.toLowerCase()}`}>
                                        {order.orderStatus}
                                    </span>
                                </div>

                                <div className="order-date">
                                    Ordered on:{" "}
                                    {new Date(order.createdAt).toLocaleDateString(
                                        "en-IN",
                                        {
                                            day: "2-digit",
                                            month: "long",
                                            year: "numeric"
                                        }
                                    )}
                                </div>

                                <div className="order-products">
                                    {order.items.map((item, index) => (
                                        <div
                                            className="order-product"
                                            key={item._id || index}
                                        >
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                            />

                                            <div>
                                                <h3>{item.name}</h3>
                                                <p>{item.brand}</p>
                                                <p>
                                                    {item.storage} · {item.color}
                                                </p>
                                                <p>Quantity: {item.quantity}</p>
                                            </div>

                                            <strong>
                                                ₹{(
                                                    item.price * item.quantity
                                                ).toLocaleString("en-IN")}
                                            </strong>
                                        </div>
                                    ))}
                                </div>

                                <div className="order-card-footer">
                                    <div>
                                        <span>Payment: {order.paymentMethod}</span>
                                    </div>

                                    <div className="order-total">
                                        <span>Total Amount</span>
                                        <strong>
                                            ₹{order.totalAmount.toLocaleString("en-IN")}
                                        </strong>
                                    </div>
                                </div>

                            </div>
                        ))}

                    </div>
                )}

            </div>
        </main>
    );
}

export default MyOrders;
