
import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

const CartContext = createContext();

export function CartProvider({ children }) {

    // Load previously saved cart data
    const [cart, setCart] = useState(() => {
        try {
            const savedCart = localStorage.getItem("phonehub-cart");

            return savedCart ? JSON.parse(savedCart) : [];
        } catch (error) {
            console.error("Error loading cart:", error);
            return [];
        }
    });

    // Save cart whenever it changes
    useEffect(() => {
        localStorage.setItem("phonehub-cart", JSON.stringify(cart));
    }, [cart]);

    // Add product to cart
    const addToCart = (product) => {
        setCart((previousCart) => {
            const existingProduct = previousCart.find(
                (item) =>
                    item.id === product.id &&
                    item.color === product.color &&
                    item.storage === product.storage
            );

            if (existingProduct) {
                return previousCart.map((item) =>
                    item.id === product.id &&
                        item.color === product.color &&
                        item.storage === product.storage
                        ? {
                            ...item,
                            quantity: item.quantity + product.quantity
                        }
                        : item
                );
            }

            return [...previousCart, product];
        });
    };

    // Update product quantity
    const updateQuantity = (id, color, storage, quantity) => {
        setCart((previousCart) =>
            previousCart.map((item) =>
                item.id === id &&
                    item.color === color &&
                    item.storage === storage
                    ? { ...item, quantity: Math.max(1, quantity) }
                    : item
            )
        );
    };

    // Remove product from cart
    const removeFromCart = (id, color, storage) => {
        setCart((previousCart) =>
            previousCart.filter(
                (item) =>
                    !(
                        item.id === id &&
                        item.color === color &&
                        item.storage === storage
                    )
            )
        );
    };

    // Clear cart after successful order
    const clearCart = () => {
        setCart([]);
    };

    // Calculate total quantity
    const cartCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    // Calculate total price
    const cartTotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                updateQuantity,
                removeFromCart,
                clearCart,
                cartCount,
                cartTotal
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}
