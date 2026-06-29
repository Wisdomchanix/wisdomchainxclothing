"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { FiSearch } from "react-icons/fi";
import Link from "next/link";

import {
  UserButton,
  useUser,
} from "@clerk/nextjs";

import {
  useCart,
} from "../context/CartContext";

import {
  FiShoppingBag,
} from "react-icons/fi";


export default function Navbar({ setSearchQuery }: any) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");


  const { user } = useUser();
  const { cart } = useCart();

  // Scroll blur
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // const handleSearch = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   setSearchQuery(query);
  // };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(query);
    setSearchOpen(false);
    document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>

      {/* NAVBAR */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 px-6 py-5 flex justify-between items-center transition-all  ${scrolled
          ? "backdrop-blur-md bg-white/10  border-white/10"
          : "bg-transparent"
          }`}
      >
        {/* LOGO */}
        <Image src="/Logo.png" alt="Wisdom Chainx" width={70} height={40} />

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-10 text-white tracking-widest">
          <a href="#" className="hover:text-[#9F8151]">Home</a>
          <a href="#" className="hover:text-[#9F8151]">Collection</a>
          <a href="#" className="hover:text-[#9F8151]">About</a>
          <a href="#" className="hover:text-[#9F8151]">Contact</a>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">

          {user && (

            <Link
              href="/cart"
              className="relative"
            >

              <UserButton />

              {cart.length > 0 && (

                <div
                  className="
          absolute
          -top-2
          -right-2
          bg-red-600
          text-white
          text-[10px]
          w-5
          h-5
          rounded-full
          flex
          items-center
          justify-center
          "
                >
                  {cart.length}
                </div>

              )}

            </Link>

          )}

          {/* DESKTOP SEARCH INPUT */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex items-center relative"
          >
            <input
              type="text"
              placeholder="Search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder:text-gray-300 px-4 py-2 pr-10 outline-none w-52 focus:w-64 transition-all duration-300 rounded-full "
            />

            {/* ICON INSIDE INPUT */}
            <button
              type="submit"
              className="absolute right-3 text-white"
            >
              <FiSearch className="cursor-pointer"></FiSearch>
            </button>
          </form>


          {/* MOBILE SEARCH ICON */}
          <button
            onClick={() => setSearchOpen(true)}
            className="md:hidden text-white text-lg"
          >
            <FiSearch className="cursor-pointer"></FiSearch>
          </button>

          {/* HAMBURGER */}
          <button
            onClick={() => setOpen(true)}
            className="md:hidden flex flex-col gap-1"
          >
            <span className="w-6 h-[2px] bg-white rounded-full"></span>
            <span className="w-4 h-[2px] bg-[#9F8151] rounded-full"></span>
            <span className="w-6 h-[2px] bg-white rounded-full"></span>
          </button>
        </div>
      </nav>

      {/* MOBILE SEARCH OVERLAY */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-500 ${searchOpen ? "visible opacity-100" : "invisible opacity-0"
          }`}
      >
        {/* BLURRED BACKGROUND */}
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-md"
          onClick={() => setSearchOpen(false)}
        ></div>

        {/* SEARCH BAR */}
        <div className="relative z-10 px-6 pt-24">
          <form
            onSubmit={handleSearch}
            className="flex items-center bg-white/10 backdrop-blur-md border border-white/20 px-4 py-3"
          >
            <input
              autoFocus
              type="text"
              placeholder="Search products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent outline-none text-white placeholder:text-gray-300"
            />

            <button type="submit" className="text-white">
              <FiSearch className="cursor-pointer"></FiSearch>
            </button>
          </form>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-500 ${open ? "visible opacity-100" : "invisible opacity-0"
          }`}
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        ></div>

        <div
          className={`absolute top-0 right-0 h-full w-[80%] max-w-sm bg-white text-black transform transition-transform duration-500 ${open ? "translate-x-0" : "translate-x-full"
            }`}
        >
          <div className="flex justify-end p-6">
            <button onClick={() => setOpen(false)} className="text-2xl">
              ✕
            </button>
          </div>

          <div className="flex flex-col px-8 mt-10 space-y-8 text-lg tracking-widest">
            <a href="#" className="relative">
              HOME
              <span className="block w-10 h-[2px] bg-[#9F8151] mt-2"></span>
            </a>

            <a href="#" className="hover:text-[#9F8151]">COLLECTION</a>
            <a href="#" className="hover:text-[#9F8151]">ABOUT</a>
            <a href="#" className="hover:text-[#9F8151]">CONTACT</a>
          </div>
        </div>
      </div>
    </>
  );
}