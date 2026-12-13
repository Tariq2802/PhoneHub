
import {
    BrowserRouter,
    Routes,
    Route,
    useLocation,
    Navigate
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import MyOrders from "./pages/MyOrders";
import Compare from "./pages/Compare";

import ProtectedRoute from "./components/ProtectedRoute";

import { CompareProvider } from "./context/CompareContext";
import { CartProvider } from "./context/CartContext";
import { useAuth } from "./context/AuthContext";

function AppContent() {
    const location = useLocation();
    const { user, loading } = useAuth();

    const isAuthPage =
        location.pathname === "/login" ||
        location.pathname === "/signup";

    // Wait until Firebase checks the login session
    if (loading) {
        return <div>Loading PhoneHub...</div>;
    }

    return (
        <>
            {!isAuthPage && <Navbar />}

            <Routes>
                {/* Default page */}
                <Route
                    path="/"
                    element={user ? <Home /> : <Navigate to="/login" replace />}
                />

                <Route path="/products" element={<Products />} />
                <Route path="/products/:id" element={<ProductDetails />} />
                <Route path="/compare" element={<Compare />} />
                <Route path="/cart" element={<Cart />} />

                <Route element={<ProtectedRoute />}>
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/my-orders" element={<MyOrders />} />
                </Route>

                <Route path="/order-success" element={<OrderSuccess />} />

                <Route
                    path="/signup"
                    element={user ? <Navigate to="/" replace /> : <Signup />}
                />

                <Route
                    path="/login"
                    element={user ? <Navigate to="/" replace /> : <Login />}
                />
            </Routes>

            {!isAuthPage && <Footer />}
        </>
    );
}

function App() {
    return (
        <CompareProvider>
            <CartProvider>
                <BrowserRouter>
                    <AppContent />
                </BrowserRouter>
            </CartProvider>
        </CompareProvider>
    );
}

export default App;
