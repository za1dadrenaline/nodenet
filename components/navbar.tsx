
"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const links = [
    { label: "About", href: "/Aboutpage" },
    { label: "Service", href: "/services" },
    { label: "Project", href: "#projects" },
    { label: "Pricing", href: "/pricing" },
    { label: "Contact", href: "/contact" },
  ];
  return (
    <nav className={`fixed top-0 inset-x-0 z-50 px-6 md:px-10 py-5 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-md shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}>
      <div className="flex items-center justify-between">
        <span className="font-heading font-bold text-lg">NodeNet</span>

        <div className="hidden md:flex items-center gap-8 text-sm text-text-secondary">
          {links.map((l) => (
            <Link key={l.label} href={l.href} className="hover:text-white transition-colors">
              {l.label}
            </Link>
          ))}
        </div>

        <Link href="/contact" className="hidden md:block">
          <button 

          className="hidden md:block bg-white text-black font-semibold text-sm px-5 py-2.5 rounded-pill hover:bg-gray-200 transition-colors">
            Get Quote
          </button>
        </Link>

        {/* Hamburger button — mobile only */}
        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
      
      {/* Mobile dropdown menu */}
      <AnimatePresence>
      {menuOpen && (
        <motion.div 
              initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="md:hidden overflow-hidden">
       <div className=" flex flex-col gap-5 mt-6 pb-4 text-lg">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-text-secondary hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
     <Link href="/contact" 
     >
                <button
      onClick={() => setMenuOpen(false)}
      className="bg-white text-black font-semibold text-sm px-5 py-2.5 rounded-pill w-fit mt-2"
    >
      Get Quote
    </button>
     </Link>   
        </div>
        </motion.div>
      )}
      </AnimatePresence>
    </nav>
  );
}
