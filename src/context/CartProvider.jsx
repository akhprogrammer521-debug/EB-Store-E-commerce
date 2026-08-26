import { useCallback, useEffect, useMemo, useState } from 'react';
import { CartContext } from './cartContext';

const CART_STORAGE_KEY = 'eb-store-cart';

const readCart = () => {
    if (typeof window === 'undefined') {
        return [];
    }

    try {
        const storedCart = window.localStorage.getItem(CART_STORAGE_KEY);
        const parsedCart = storedCart ? JSON.parse(storedCart) : [];
        return Array.isArray(parsedCart) ? parsedCart : [];
    } catch {
        return [];
    }
};

const createCartItem = (product) => ({
    id: product.id,
    title: product.title,
    price: Number(product.price) || 0,
    thumbnail: product.thumbnail ?? product.images?.[0] ?? '',
    category: product.category ?? '',
    quantity: 1,
});

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(readCart);

    useEffect(() => {
        window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    }, [cartItems]);

    useEffect(() => {
        const handleStorageChange = (event) => {
            if (event.key === CART_STORAGE_KEY) {
                setCartItems(readCart());
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    const addToCart = useCallback((product) => {
        if (!product?.id) {
            return;
        }

        setCartItems((currentItems) => {
            const existingItem = currentItems.find((item) => item.id === product.id);

            if (existingItem) {
                return currentItems.map((item) => (
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                ));
            }

            return [...currentItems, createCartItem(product)];
        });
    }, []);

    const updateQuantity = useCallback((productId, quantity) => {
        const nextQuantity = Math.max(1, Number(quantity) || 1);

        setCartItems((currentItems) => currentItems.map((item) => (
            item.id === productId ? { ...item, quantity: nextQuantity } : item
        )));
    }, []);

    const removeFromCart = useCallback((productId) => {
        setCartItems((currentItems) => currentItems.filter((item) => item.id !== productId));
    }, []);

    const clearCart = useCallback(() => setCartItems([]), []);

    const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
    const cartSubtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

    const value = useMemo(() => ({
        cartItems,
        cartCount,
        cartSubtotal,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
    }), [addToCart, cartCount, cartItems, cartSubtotal, clearCart, removeFromCart, updateQuantity]);

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
