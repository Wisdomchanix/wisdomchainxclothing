"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function NewArrivals() {
  const images = [
    "/products/GreenButtonDown.png",
    "/products/BlackButtonDown.png",
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[80vh] md:h-screen overflow-hidden">
      
      {/* BACKGROUND IMAGES */}
      {images.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-[1800ms] ease-in-out
          ${current === index ? "opacity-100" : "opacity-0"}`}
        >
          <img
            src={image}
            alt="New Collection"
            className="w-full h-full object-cover scale-105"
          />

          {/* Luxury Overlay */}
          <div className="absolute inset-0 bg-black/35 backdrop-blur-[1px]" />
        </div>
      ))}

      {/* CONTENT */}
      <div className="absolute inset-0 flex items-center justify-center z-10 px-6">

        <Link
          href="/product/buttondown-shirt"
          className="group text-center"
        >
          <p className="text-white tracking-[8px] uppercase mb-4 text-sm md:text-base">
            Discover The Collection
          </p>

          <h2
            className="
              text-white
              text-5xl
              md:text-8xl
              font-serif
              transition-all
              duration-700
              group-hover:tracking-[10px]
            "
          >
            New Arrivals
          </h2>

          <div
            className="
              w-0
              h-[1px]
              bg-[#9F8151]
              mx-auto
              mt-5
              group-hover:w-full
              transition-all
              duration-700
            "
          />
        </Link>

      </div>
    </section>
  );
}