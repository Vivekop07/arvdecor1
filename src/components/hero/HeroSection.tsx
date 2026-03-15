"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center"
      style={{ paddingTop: "80px", backgroundColor: "#ffffff" }}
    >
      <div className="container-max w-full px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Column – Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium w-fit"
              style={{ backgroundColor: "#FDE4EC", color: "#C89B3C" }}
            >
              ✨ Premium Event Decoration
            </motion.div>

            {/* Headline */}
            <h1
              className="text-5xl md:text-6xl font-bold leading-tight"
              style={{ color: "#1A1A1A", fontSize: "clamp(40px, 5vw, 60px)" }}
            >
              Make Your{" "}
              <span style={{ color: "#C89B3C" }}>Celebration</span>{" "}
              Unforgettable
            </h1>

            {/* Subtext */}
            <p className="text-base font-medium" style={{ color: "#6b7280" }}>
              Birthday • Anniversary • Events • Parties
            </p>

            <p className="text-base leading-relaxed" style={{ color: "#4b5563", maxWidth: "480px" }}>
              Transform any space into a magical celebration. Professional decoration services
              across Noida, Greater Noida & Delhi NCR.
            </p>

            {/* Buttons */}
            <div className="flex items-center gap-4 flex-wrap">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/contact"
                  id="hero-book-now"
                  className="inline-flex items-center gap-2 font-semibold text-white transition-all"
                  style={{
                    backgroundColor: "#C89B3C",
                    borderRadius: "999px",
                    padding: "14px 28px",
                    fontSize: "15px",
                  }}
                >
                  Book Now 🎉
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/themes"
                  id="hero-view-themes"
                  className="inline-flex items-center gap-2 font-semibold transition-all"
                  style={{
                    border: "1px solid #DDD",
                    borderRadius: "999px",
                    padding: "14px 28px",
                    fontSize: "15px",
                    color: "#1A1A1A",
                    backgroundColor: "transparent",
                  }}
                >
                  View Themes →
                </Link>
              </motion.div>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="flex gap-8 pt-4"
            >
              {[
                { value: "500+", label: "Events Done" },
                { value: "4.9★", label: "Average Rating" },
                { value: "5+", label: "Years Exp." },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold" style={{ color: "#C89B3C" }}>
                    {stat.value}
                  </div>
                  <div className="text-xs" style={{ color: "#6b7280" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column – Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="relative"
          >
            <div
              className="relative rounded-3xl overflow-hidden"
              style={{ height: "520px", background: "#FDE4EC" }}
            >
              <Image
                src="/images/hero-decor.jpg"
                alt="Beautiful ARVDecor event decoration setup with balloons and flowers"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {/* Floating Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="absolute bottom-6 left-6 rounded-2xl px-4 py-3 backdrop-blur-sm"
                style={{ backgroundColor: "rgba(255,255,255,0.9)", boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}
              >
                <p className="text-xs font-medium" style={{ color: "#6b7280" }}>Just booked!</p>
                <p className="text-sm font-semibold" style={{ color: "#1A1A1A" }}>Birthday Setup – Golden Theme</p>
                <p className="text-xs font-bold" style={{ color: "#C89B3C" }}>⭐ 5.0 · Noida, Sector 62</p>
              </motion.div>
            </div>
            {/* Decorative blob */}
            <div
              className="absolute -z-10 rounded-full blur-3xl opacity-30"
              style={{
                backgroundColor: "#C89B3C",
                width: "300px",
                height: "300px",
                top: "-40px",
                right: "-40px",
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
