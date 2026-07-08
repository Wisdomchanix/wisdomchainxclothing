"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

import {
    useUser,
} from "@clerk/nextjs";

const CartContext =
    createContext<any>(null);

export function CartProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user } = useUser();

    const [cart, setCart] =
        useState<any[]>([]);

    const cartKey =
        user
            ? `cart-${user.id}`
            : "guest-cart";

    // LOAD
    useEffect(() => {
        const saved =
            localStorage.getItem(
                cartKey
            );

        if (saved) {
            setCart(
                JSON.parse(saved)
            );
        } else {
            setCart([]);
        }
    }, [cartKey]);

    // SAVE
    useEffect(() => {
        localStorage.setItem(
            cartKey,
            JSON.stringify(
                cart
            )
        );
    }, [cart, cartKey]);

    // ADD
    const addToCart = (
        product: any
    ) => {
        setCart((prev) => {
            const existing =
                prev.find(
                    (
                        item
                    ) =>
                        item.slug ===
                        product.slug &&
                        item.color ===
                        product.color &&
                        item.size ===
                        product.size
                );

            if (existing) {
                return prev.map(
                    (item) =>
                        item.slug ===
                            product.slug &&
                            item.color ===
                            product.color &&
                            item.size ===
                            product.size
                            ? {
                                ...item,
                                quantity:
                                    item.quantity +
                                    1,
                            }
                            : item
                );
            }

            return [
                ...prev,
                {
                    ...product,
                    quantity: 1,
                },
            ];
        });
    };

    // REMOVE
    const removeFromCart = (
        index: number
    ) => {
        setCart((prev) =>
            prev.filter(
                (_item, i) =>
                    i !== index
            )
        );
    };

    //   INCREASE 

    const increaseQuantity = (
        index: number
    ) => {
        setCart((prev) =>
            prev.map((item, i) =>
                i === index
                    ? {
                        ...item,
                        quantity:
                            item.quantity + 1,
                    }
                    : item
            )
        );
    };

    // DECREASE 
    const decreaseQuantity = (
        index: number
    ) => {
        setCart((prev) =>
            prev
                .map((item, i) =>
                    i === index
                        ? {
                            ...item,
                            quantity:
                                item.quantity - 1,
                        }
                        : item
                )
                .filter(
                    (item) =>
                        item.quantity > 0
                )
        );
    };

    // CLEAR
    const clearCart = () => {
        setCart([]);
    };

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                removeFromCart,
                increaseQuantity,
                decreaseQuantity,
                clearCart,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () =>
    useContext(
        CartContext
    );