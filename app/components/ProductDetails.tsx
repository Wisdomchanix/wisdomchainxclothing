"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import AddToCart from "./AddToCart";

export default function ProductDetails({ product }: any) {
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]
  );

  const [selectedImage, setSelectedImage] = useState(
    product.colors[0].image
  );

  const [selectedSize, setSelectedSize] =
    useState("");

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: 1.2,
        ease: "easeOut",
      }}
      className="bg-[#faf8f5] min-h-screen pt-32 pb-20 px-6 md:px-16"
    >

      <div className="grid lg:grid-cols-2 gap-16 items-start">

        {/* LEFT SIDE */}
        <div>

          {/* MAIN IMAGE */}
          <motion.div
            initial={{
              scale: 1.08,
              opacity: 0,
            }}

            animate={{
              scale: 1,
              opacity: 1,
            }}

            transition={{
              duration: 0.5,
              ease: "easeOut",
            }}

            className="overflow-hidden bg-white rounded-2xl"
          >
            <img
              src={selectedImage}
              alt={product.name}
              className="w-full h-[700px] object-cover transition duration-500"
            />
          </motion.div>

          {/* SWIPEABLE THUMBNAILS */}
          <div className="flex gap-4 overflow-x-auto mt-5 scrollbar-hide pb-2">

            {product.colors.map((color: any, index: number) => (
              <button
                key={index}
                onClick={() => {
                  setSelectedColor(color);
                  setSelectedImage(color.image);
                }}
                className={`min-w-[90px] h-[110px] overflow-hidden border-2 transition ${selectedColor.name === color.name
                  ? "border-[#0A4834]"
                  : "border-transparent"
                  }`}
              >
                <img
                  src={color.image}
                  alt={color.name}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}

          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="lg:sticky lg:top-32">

          <p className="uppercase tracking-[0.3em] text-[#9F8151] text-sm mb-4">
            Wisdom Chainx
          </p>

          <h1 className="text-4xl md:text-5xl font-serif text-[#0A4834] leading-tight mb-6">
            {product.name}
          </h1>

          <p className="text-2xl text-[#9F8151] mb-8">
            {product.price}
          </p>

          <p className="text-gray-600 leading-relaxed text-lg mb-10">
            {product.description}
          </p>

          {/* COLOR SELECT */}
          <div className="mb-10">

            <h3 className="text-[#0A4834] font-medium mb-4 tracking-wide">
              Select Color
            </h3>

            <div className="flex gap-4">

              {product.colors.map((color: any, index: number) => (
                <button
                  key={index}
                  onClick={() => {
                    setSelectedColor(color);
                    setSelectedImage(color.image);
                  }}
                  className={`w-10 h-10 rounded-full border-2 transition ${selectedColor.name === color.name
                    ? "border-[#0A4834] scale-110"
                    : "border-gray-300"
                    }`}
                  style={{
                    backgroundColor: color.value,
                  }}
                />
              ))}

            </div>
          </div>

          {/* SIZE */}
          <div className="mb-8">

            <h3 className="text-[#0A4834] font-medium mb-4 tracking-wide">
              Select Size
            </h3>

            <select
              value={selectedSize}
              onChange={(e) =>
                setSelectedSize(e.target.value)
              }
              className="border border-gray-300 bg-white px-5 py-4 w-full text-black"
            >
              <option value="">
                Select Size
              </option>

              <option>S</option>
              <option>M</option>
              <option>L</option>
              <option>XL</option>
            </select>
          </div>

          {/* BUTTONS */}
          <div className="space-y-4">

            <AddToCart
              product={{
                ...product,
                slug: product.slug,
              }}
              selectedColor={selectedColor}
              selectedSize={selectedSize}
            />

            <button className="w-full border border-[#0A4834] text-[#0A4834] py-4 tracking-[0.2em] uppercase hover:bg-[#0A4834] hover:text-white transition duration-500">
              Buy Now
            </button>
          </div>

          {/* EXTRA INFO */}
          <div className="mt-12 border-t border-gray-200 pt-8 space-y-4 text-sm text-gray-500">
            <p>✓ Free nationwide delivery on orders above ₦100,000</p>
            <p>✓ Tailored luxury fit</p>
            <p>✓ Premium handcrafted finishing</p>
          </div>
        </div>
      </div>
    </motion.section >
  );
}