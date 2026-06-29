"use client";

import { useUser } from "@clerk/nextjs";
import {
  useRouter,
  usePathname,
} from "next/navigation";

import { useCart } from "../context/CartContext";

export default function AddToCart({
  product,
  selectedColor,
  selectedSize,
}: {
  product: any;
  selectedColor: any;
  selectedSize: string;
}) {
  const { isSignedIn } = useUser();

  const router = useRouter();

  const pathname = usePathname();

  const { addToCart } = useCart();

  const handleClick = () => {
    if (!isSignedIn) {
      router.push(
        `/sign-up?redirect_url=${pathname}`
      );

      return;
    }

    addToCart({
      slug: product.slug,
      name: product.name,
      price: product.price,

      // Save selected image
      image: selectedColor.image,

      // Save selected color
      color: selectedColor.name,

      // Save selected size
      size: selectedSize,
    });

    router.push("/cart");
  };

  return (
    <button
      onClick={handleClick}
      className="
      w-full
      bg-[#0A4834]
      text-white
      py-4
      uppercase
      tracking-[0.25em]
      transition-all
      duration-500
      hover:bg-[#083c2c]
      hover:tracking-[0.35em]
      hover:scale-[1.02]
      hover:shadow-[0_20px_60px_rgba(10,72,52,.25)]
      "
    >
      Add to Cart
    </button>
  );
}