
import { Link, useLocation, Navigate } from "react-router-dom";
import {
    CheckCircle,
    Package,
    ShoppingBag,
    MapPin
} from "lucide-react";

function OrderSuccess() {
    const location = useLocation();
    const order = location.state?.order;

    // Redirect if no order information is available
    if (!order) {
        return <Navigate to="/products" replace />;
    }

    return (
        <main className="order-success-page">

            <div className="success-card">

                <div className="success-icon">
                    <CheckCircle size={55} />
                </div>

                <p className="eyebrow">PHONEHUB ORDER CONFIRMATION</p>

                <h1>Thank You for Your Order!</h1>

                <p className="success-message">
                    Your order has been placed successfully.
                    We appreciate your purchase.
                </p>

                <div className="order-id-box">
                    <span>Order ID</span>
                    <strong>{order._id}</strong>
                </div>

                <div className="order-status">
                    <Package size={20} />
                    <div>
                        <strong>Order Status: {order.orderStatus}</strong>
                        <p>Payment Method: {order.paymentMethod}</p>
                    </div>
                </div>

                <section className="success-details">
                    <h2>Customer Details</h2>

                    <p><strong>Name:</strong> {order.customer.name}</p>
                    <p><strong>Email:</strong> {order.customer.email}</p>
                    <p><strong>Phone:</strong> {order.customer.phone}</p>
                </section>

                <section className="success-details">
                    <h2>
                        <MapPin size={19} /> Delivery Address
                    </h2>

                    <p>{order.shippingAddress.address}</p>
                    <p>
                        {order.shippingAddress.city},{" "}
                        {order.shippingAddress.state} -{" "}
                        {order.shippingAddress.pincode}
                    </p>
                </section>

                <section className="success-details">
                    <h2>Ordered Products</h2>

                    {order.items.map((item, index) => (
                        <div
                            className="success-product"
                            key={item._id || index}
                        >
                            <img src={item.image} alt={item.name} />

                            <div>
                                <h3>{item.name}</h3>
                                <p>{item.brand}</p>
                                <p>{item.storage} · {item.color}</p>
                                <p>Quantity: {item.quantity}</p>
                                <strong>
                                    ₹{(item.price * item.quantity)
                                        .toLocaleString("en-IN")}
                                </strong>
                            </div>
                        </div>
                    ))}
                </section>

                <div className="success-total">
                    <span>Total Amount</span>
                    <strong>
                        ₹{order.totalAmount.toLocaleString("en-IN")}
                    </strong>
                </div>

                <Link to="/products" className="primary-btn continue-btn">
                    <ShoppingBag size={18} />
                    Continue Shopping
                </Link>

            </div>

        </main>
    );
}

export default OrderSuccess;
