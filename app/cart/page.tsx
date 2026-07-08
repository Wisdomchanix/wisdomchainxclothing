"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";
import { FiTrash2 } from "react-icons/fi";

export default function CartPage() {
    const { cart, removeFromCart, increaseQuantity, decreaseQuantity, } = useCart();

    const subtotal =
        cart.reduce(
            (
                total: number,
                item: any
            ) =>
                total +
                (
                    Number(
                        item.price
                            .replace(
                                "₦",
                                ""
                            )
                            .replace(
                                ",",
                                ""
                            )
                    ) *
                    item.quantity
                ),
            0
        );

    // EMPTY CART
    if (cart.length === 0) {
        return (
            <section className="min-h-screen flex flex-col items-center justify-center bg-[#F8F6F2]">
                <h1 className="text-5xl font-serif text-[#0A4834] mb-4">
                    Your Cart is Empty
                </h1>

                <p className="text-gray-500 mb-8">
                    Luxury begins with your first piece.
                </p>

                <Link
                    href="/"
                    className="bg-[#0A4834] text-white px-8 py-4"
                >
                    Explore Collection
                </Link>
            </section>
        );
    }

    return (
        <section className="w-full min-h-screen bg-[#FAF8F5] pt-32 pb-24">
            <div className="max-w-[1700px] mx-auto px-6 md:px-10 2xl:px-16">
                {/* HEADER */}
                <div className="mb-14">
                    <p className="uppercase tracking-[0.35em] text-[#9F8151] text-sm mb-3">
                        Wisdom Chainx
                    </p>

                    <h1 className="text-5xl md:text-7xl font-serif text-[#0A4834]">
                        Shopping Cart
                    </h1>
                </div>

                {/* CONTENT */}
                <div className="grid lg:grid-cols-[1.6fr_.8fr] gap-10">
                    {/* LEFT */}
                    <div className="space-y-6">
                        {cart.map((item: any, index: number) => (
                            <div
                                key={index}
                                className="
                  bg-white
                  rounded-[28px]
                  p-6
                  grid
                  grid-cols-1
                  sm:grid-cols-[140px_1fr]
                  md:grid-cols-[160px_1fr]
                  gap-6
                  shadow-[0_10px_40px_rgba(0,0,0,.04)]
                "
                            >
                                {/* IMAGE */}
                                <div className="w-full h-[220px] sm:h-[180px] md:h-[220px] rounded-[18px] overflow-hidden bg-[#F5F3EF]">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="
                      w-full
                      h-full
                      object-cover
                      object-center
                      transition
                      duration-700
                      hover:scale-[1.03]
                    "
                                    />
                                </div>

                                {/* DETAILS */}
                                <div className="flex flex-col justify-between">
                                    <div>
                                        <h2 className="text-xl md:text-2xl font-serif text-[#0A4834]">
                                            {item.name}
                                        </h2>

                                        <p className="text-[#9F8151] mt-2 text-lg">
                                            {item.price}
                                        </p>

                                        <div className="mt-5 text-sm text-gray-500 space-y-2">
                                            <p>Color — {item.color}</p>
                                            <p>Size — {item.size}</p>
                                            <div className="mt-4">
                                                <p className="mb-2">
                                                    Quantity
                                                </p>

                                                <div
                                                    className="
                                            flex
                                            items-center
                                            gap-4
                                            "
                                                >

                                                    <button
                                                        onClick={() =>
                                                            decreaseQuantity(
                                                                index
                                                            )
                                                        }
                                                        className="
                                            w-9
                                            h-9
                                            rounded-full
                                            border
                                            "
                                                    >
                                                        −
                                                    </button>

                                                    <span>
                                                        {item.quantity}
                                                    </span>

                                                    <button
                                                        onClick={() =>
                                                            increaseQuantity(
                                                                index
                                                            )
                                                        }
                                                        className="
                                            w-9
                                            h-9
                                            rounded-full
                                            border
                                            "
                                                    >
                                                        +
                                                    </button>

                                                </div>

                                            </div>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => removeFromCart(index)}
                                        className="
                      mt-6
                      flex
                      items-center
                      gap-2
                      text-red-500
                      hover:opacity-70
                      transition
                    "
                                    >
                                        <FiTrash2 />
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* RIGHT SUMMARY */}
                    <div
                        className="
              bg-white
              rounded-[32px]
              p-8
              h-fit
              lg:sticky
              lg:top-32
              shadow-[0_10px_50px_rgba(0,0,0,.04)]
            "
                    >
                        <div className="mt-10">

                            <div className="flex justify-between">

                                <span>
                                    Items
                                </span>

                                <span>
                                    {cart.length}
                                </span>

                            </div>

                            <div
                                className="
flex
justify-between
mt-5
text-2xl
text-[#0A4834]
font-serif
"
                            >

                                <span>
                                    Subtotal
                                </span>

                                <span>
                                    ₦
                                    {subtotal.toLocaleString()}
                                </span>

                            </div>

                        </div>

                        <h2 className="text-3xl font-serif text-[#0A4834] mt-3">
                            {cart.length} Items
                        </h2>

                        <button
                            className="
                mt-10
                w-full
                bg-[#0A4834]
                text-white
                py-5
                uppercase
                tracking-[0.25em]
                hover:scale-[1.02]
                transition
              "
                        >
                            Checkout
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}