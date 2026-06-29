"use client";

import { useUser } from "@clerk/nextjs";
import { useRouter, usePathname } from "next/navigation";

export default function AddToCart() {
  const { isSignedIn } = useUser();

  const router = useRouter();

  const pathname = usePathname();

  const handleClick = () => {
    if (!isSignedIn) {
      router.push(
        `/sign-up?redirect_url=${pathname}`
      );

      return;
    }

    alert("Added to cart");
  };

  return (
    <button
      onClick={handleClick}
      className="
      w-full bg-[#0A4834] text-white py-4 hover:bg-[#083c2c] text-white uppercase tracking-[0.25em] transition-all duration-500 hover:tracking-[0.35em] hover:scale-[1.02] hover:shadow-[0_20px_60px_rgba(10,72,52,.25)]
      "
    >
      Add to Cart
    </button>
  );
}