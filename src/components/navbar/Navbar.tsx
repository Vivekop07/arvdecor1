"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/themes", label: "Themes" },
  { href: "/#services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: "#ffffff",
        boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.08)" : "none",
        height: "80px",
      }}
    >
      <div className="container-max h-full flex items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
          <span
            className="text-2xl font-bold"
            style={{ color: "#1A1A1A", fontFamily: "var(--font-poppins), sans-serif" }}
          >
            ARV<span style={{ color: "#C89B3C" }}>Decor</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium transition-colors duration-200 hover:text-yellow-600"
              style={{ color: "#1A1A1A" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Book Now Button (Desktop) */}
        <Link
          href="/contact"
          className="hidden md:inline-flex items-center text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 hover:scale-105"
          style={{
            backgroundColor: "#1A1A1A",
            borderRadius: "999px",
            padding: "12px 24px",
          }}
          id="navbar-book-now"
        >
          Book Now
        </Link>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          id="navbar-hamburger"
        >
          {mobileOpen ? <X size={24} color="#1A1A1A" /> : <Menu size={24} color="#1A1A1A" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-[80px] left-0 right-0 flex flex-col gap-0 py-4 shadow-xl"
            style={{ backgroundColor: "#ffffff" }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-8 py-3 text-sm font-medium hover:bg-gray-50 transition-colors"
                style={{ color: "#1A1A1A" }}
              >
                {link.label}
              </Link>
            ))}
            <div className="px-8 pt-3">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="block text-center text-sm font-semibold text-white py-3"
                style={{ backgroundColor: "#1A1A1A", borderRadius: "999px" }}
              >
                Book Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
