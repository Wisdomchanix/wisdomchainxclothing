"use client"

import { useState } from "react";
import Navbar from "./components/navbar";
import Collection from "./components/Collection";
import NewArrivals from "./components/NewArrivals";
import Footer from "./components/Footer";
import { motion } from "framer-motion";

export default function Home() {

  const [searchQuery, setSearchQuery] = useState("")

  return (
    <>
      <Navbar setSearchQuery={setSearchQuery} />

      <section className="relative h-screen w-full overflow-hidden">

        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/Old money asthetics.jpg"
            alt="Wisdom Chainx"
            className="w-full h-full object-cover"
          />

          {/* Green Overlay */}
          <div className="absolute inset-0 bg-[#0A4834]/50"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 flex items-center justify-center h-full text-center px-6">
          <div>
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 1.3,
                  ease: "easeOut",
                }}
                className="font-playfair text-white text-5xl md:text-7xl"
              >
                Wisdom Chainx
              </motion.h1>
            </div>

            <div className="w-16 h-[1px] bg-[#9F8151] mx-auto my-6"></div>

            <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className=" font-lato text-[#EAE7DC] tracking-[0.3em] uppercase">
              Peacock
            </motion.p>

            <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="font-lato mt-6 text-gray-200 max-w-md mx-auto">
              Crafted for those who understand that true luxury is never loud.
            </motion.p>
          </div>
        </div>
      </section>

      <Collection searchQuery={searchQuery} />
      <NewArrivals />
      <Footer/>
    </>


  );
}
