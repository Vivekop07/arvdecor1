"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const themes = [
  {
    id: "golden",
    title: "Golden Luxury",
    price: "₹2,499",
    image: "/images/themes/golden-theme.jpg",
    tag: "Best Seller",
  },
  {
    id: "pink-princess",
    title: "Pink Princess",
    price: "₹1,999",
    image: "/images/themes/pink-theme.jpg",
    tag: "Popular",
  },
  {
    id: "royal-blue",
    title: "Royal Blue",
    price: "₹2,199",
    image: "/images/themes/blue-theme.jpg",
    tag: "Trending",
  },
  {
    id: "floral-garden",
    title: "Floral Garden",
    price: "₹2,799",
    image: "/images/themes/floral-theme.jpg",
    tag: "Premium",
  },
  {
    id: "rustic-love",
    title: "Rustic Love",
    price: "₹1,799",
    image: "/images/themes/rustic-theme.jpg",
    tag: "New",
  },
  {
    id: "star-night",
    title: "Star Night",
    price: "₹2,299",
    image: "/images/themes/starnight-theme.jpg",
    tag: "Popular",
  },
];

export default function PopularThemesSection() {
  return (
    <section style={{ padding: "80px 24px", backgroundColor: "#ffffff" }}>
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold mb-2" style={{ color: "#C89B3C", letterSpacing: "0.1em" }}>
            DECORATION THEMES
          </p>
          <h2 className="font-bold" style={{ color: "#1A1A1A", fontSize: "32px" }}>
            Popular Themes
          </h2>
          <p className="mt-3 text-base" style={{ color: "#6b7280", maxWidth: "480px", margin: "12px auto 0" }}>
            Choose from our most loved decoration setups
          </p>
        </motion.div>

        {/* Themes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {themes.map((theme, i) => (
            <motion.div
              key={theme.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -6 }}
              className="relative group cursor-pointer"
              style={{
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "0 4px 20px rgba(0,0,0,0.10)",
                height: "340px",
              }}
            >
              {/* Image */}
              <Image
                src={theme.image}
                alt={`${theme.title} decoration setup by ARVDecor`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />

              {/* Gradient Overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.1) 60%, transparent 100%)",
                }}
              />

              {/* Tag Badge */}
              <div
                className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold"
                style={{ backgroundColor: "#C89B3C", color: "#ffffff" }}
              >
                {theme.tag}
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-lg font-bold text-white mb-1">{theme.title}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-base font-semibold" style={{ color: "#FFD700" }}>
                    {theme.price}
                  </span>
                  <Link
                    href={`/contact?theme=${theme.id}`}
                    id={`theme-book-${theme.id}`}
                    className="text-xs font-semibold text-white px-4 py-2 rounded-full transition-all hover:opacity-90"
                    style={{ backgroundColor: "#C89B3C" }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-center mt-10"
        >
          <Link
            href="/themes"
            id="themes-view-all"
            className="inline-flex items-center gap-2 font-semibold transition-all hover:opacity-80"
            style={{
              color: "#C89B3C",
              border: "1px solid #C89B3C",
              borderRadius: "999px",
              padding: "12px 28px",
            }}
          >
            View All Themes →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
