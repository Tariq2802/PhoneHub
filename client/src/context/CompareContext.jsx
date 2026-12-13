
import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

const CompareContext = createContext();

export function CompareProvider({ children }) {
    const { user, loading } = useAuth();

    const userId = user?.uid || "guest";

    const [compareProducts, setCompareProducts] = useState([]);
    const [loadedUserId, setLoadedUserId] = useState(null);

    // Load comparison products for the current user
    useEffect(() => {
        if (loading) return;

        const storageKey = `phonehub-compare-${userId}`;

        try {
            const savedProducts = JSON.parse(
                localStorage.getItem(storageKey)
            ) || [];

            setCompareProducts(savedProducts);
        } catch {
            setCompareProducts([]);
        }

        setLoadedUserId(userId);
    }, [userId, loading]);

    // Save comparison products separately for each user
    useEffect(() => {
        if (loading || loadedUserId !== userId) return;

        localStorage.setItem(
            `phonehub-compare-${userId}`,
            JSON.stringify(compareProducts)
        );
    }, [compareProducts, userId, loadedUserId, loading]);

    const toggleCompare = (product) => {
        setCompareProducts((previous) => {
            const alreadyAdded = previous.some(
                (item) => item._id === product._id
            );

            if (alreadyAdded) {
                return previous.filter(
                    (item) => item._id !== product._id
                );
            }

            if (previous.length >= 3) {
                alert("You can compare a maximum of 3 smartphones.");
                return previous;
            }

            return [...previous, product];
        });
    };

    const isInCompare = (productId) =>
        compareProducts.some((item) => item._id === productId);

    const removeFromCompare = (productId) =>
        setCompareProducts((previous) =>
            previous.filter((item) => item._id !== productId)
        );

    const clearCompare = () => setCompareProducts([]);

    return (
        <CompareContext.Provider
            value={{
                compareProducts,
                toggleCompare,
                isInCompare,
                removeFromCompare,
                clearCompare
            }}
        >
            {children}
        </CompareContext.Provider>
    );
}

export function useCompare() {
    return useContext(CompareContext);
}
