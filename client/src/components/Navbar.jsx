
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useCompare } from "../context/CompareContext";

import {
    Search,
    ShoppingBag,
    UserRound,
    Menu,
    GitCompareArrows
} from "lucide-react";

function Navbar() {
    const { compareProducts } = useCompare();
    const { user } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await signOut(auth);
            navigate("/login");
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    return (
        <header className="navbar">

            <Link to="/" className="brand">
                Phone<span>Hub</span>
            </Link>

            <nav className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/products">Smartphones</Link>
                <Link to="/compare" className="nav-compare-link">
                    <GitCompareArrows size={16} />
                    Compare
                    {compareProducts.length > 0 && (
                        <span className="compare-count">
                            {compareProducts.length}
                        </span>
                    )}
                </Link>
                {/* <Link to="/deals">Deals</Link> */}
                <Link to="/about">About</Link>
            </nav>

            <div className="nav-actions">

                {/* <button aria-label="Search">
                    <Search />
                </button> */}

                {user ? (
                    <div className="navbar-user">

                        <span>
                            Hi, {user.displayName || "Customer"}
                        </span>

                        <Link to="/my-orders">
                            My Orders
                        </Link>

                        <button onClick={handleLogout}>
                            Logout
                        </button>

                    </div>
                ) : (
                    <Link to="/login" aria-label="Login">
                        <UserRound />
                    </Link>
                )}

                <Link to="/cart" aria-label="Shopping cart">
                    <ShoppingBag />
                </Link>

                <button className="mobile-menu" aria-label="Menu">
                    <Menu />
                </button>

            </div>
        </header>
    );
}

export default Navbar;
