
import { Link } from "react-router-dom";
import { Smartphone, Globe, Mail, ShoppingBag } from "lucide-react";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-brand">
                    <h2>Phone<span>Hub</span></h2>
                    <p>
                        Upgrade Your World.
                        <br />
                        Discover premium smartphones with the latest
                        technology, powerful performance and stunning design.
                    </p>

                    <div className="footer-socials">
                        <a href="/products" aria-label="Smartphones"><Smartphone /></a>
                        <a href="/products" aria-label="Shop"><ShoppingBag /></a>
                        <a href="mailto:support@phonehub.com" aria-label="Email"><Mail /></a>
                        <a href="/" aria-label="Website"><Globe /></a>
                    </div>
                </div>

                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <Link to="/">Home</Link>
                    <Link to="/products">Smartphones</Link>
                    <Link to="/my-orders">My Orders</Link>
                    <Link to="/cart">Shopping Cart</Link>
                </div>

                <div className="footer-links">
                    <h3>Customer Support</h3>
                    <Link to="/about">About Us</Link>
                    <Link to="/products">Browse Products</Link>
                    <Link to="/login">My Account</Link>
                    <Link to="/signup">Create Account</Link>
                </div>

                <div className="footer-contact">
                    <h3>Our Store</h3>
                    <p><Smartphone size={17} /> Premium Smartphones</p>
                    <p>Quality. Innovation. Reliability.</p>
                    <p>Upgrade Your World with PhoneHub.</p>
                </div>

            </div>

            <div className="footer-bottom">
                <p>© {new Date().getFullYear()} PhoneHub. All rights reserved.</p>
                <p>Designed with care for smartphone lovers.</p>
            </div>
        </footer>
    );
}

export default Footer;
