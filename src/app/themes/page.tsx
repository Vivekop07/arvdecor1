import type { Metadata } from "next";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Decoration Themes – ARVDecor | Noida, Delhi NCR",
  description:
    "Browse all ARVDecor decoration themes for birthdays, anniversaries, baby showers, proposals and more. Starting from ₹1,799.",
};

const allThemes = [
  { id: "golden", title: "Golden Luxury", price: "₹2,499", image: "/images/themes/golden-theme.jpg", category: "Birthday", tag: "Best Seller" },
  { id: "pink-princess", title: "Pink Princess", price: "₹1,999", image: "/images/themes/pink-theme.jpg", category: "Birthday", tag: "Popular" },
  { id: "royal-blue", title: "Royal Blue", price: "₹2,199", image: "/images/themes/blue-theme.jpg", category: "Anniversary", tag: "Trending" },
  { id: "floral-garden", title: "Floral Garden", price: "₹2,799", image: "/images/themes/floral-theme.jpg", category: "Baby Shower", tag: "Premium" },
  { id: "rustic-love", title: "Rustic Love", price: "₹1,799", image: "/images/themes/rustic-theme.jpg", category: "Anniversary", tag: "New" },
  { id: "star-night", title: "Star Night", price: "₹2,299", image: "/images/themes/starnight-theme.jpg", category: "Proposal", tag: "Popular" },
  { id: "balloon-burst", title: "Balloon Burst", price: "₹1,599", image: "/images/themes/golden-theme.jpg", category: "Birthday", tag: "Budget" },
  { id: "fairy-lights", title: "Fairy Lights", price: "₹2,099", image: "/images/themes/starnight-theme.jpg", category: "Proposal", tag: "Romantic" },
  { id: "boho-chic", title: "Boho Chic", price: "₹2,499", image: "/images/themes/floral-theme.jpg", category: "Baby Shower", tag: "Trending" },
];

const categories = ["All", "Birthday", "Anniversary", "Baby Shower", "Proposal", "Corporate"];

export default function ThemesPage() {
  return (
    <main>
      <Navbar />
      <div style={{ paddingTop: "80px" }}>
        {/* Page Header */}
        <div
          className="text-center py-16 px-6"
          style={{ backgroundColor: "#F5F5F5" }}
        >
          <p className="text-sm font-semibold mb-2" style={{ color: "#C89B3C", letterSpacing: "0.1em" }}>
            EXPLORE
          </p>
          <h1 className="text-4xl font-bold mb-3" style={{ color: "#1A1A1A" }}>
            All Decoration Themes
          </h1>
          <p className="text-base" style={{ color: "#6b7280" }}>
            Find the perfect decoration setup for your celebration
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex gap-3 flex-wrap justify-center px-6 py-6" style={{ backgroundColor: "#ffffff", borderBottom: "1px solid #f0f0f0" }}>
          {categories.map((cat) => (
            <button
              key={cat}
              className="px-4 py-2 rounded-full text-sm font-medium transition-all"
              style={{
                backgroundColor: cat === "All" ? "#C89B3C" : "#F5F5F5",
                color: cat === "All" ? "#ffffff" : "#1A1A1A",
                border: "1px solid transparent",
                cursor: "pointer",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Themes Grid */}
        <section style={{ padding: "48px 24px", backgroundColor: "#ffffff" }}>
          <div className="container-max">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {allThemes.map((theme) => (
                <div
                  key={theme.id}
                  className="relative group"
                  style={{
                    borderRadius: "16px",
                    overflow: "hidden",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.10)",
                    height: "320px",
                  }}
                >
                  <Image
                    src={theme.image}
                    alt={`${theme.title} decoration theme by ARVDecor`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.05) 60%, transparent 100%)" }}
                  />
                  <div
                    className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold"
                    style={{ backgroundColor: "#C89B3C", color: "#ffffff" }}
                  >
                    {theme.tag}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="text-xs mb-1" style={{ color: "rgba(255,255,255,0.7)" }}>{theme.category}</p>
                    <h3 className="text-lg font-bold text-white mb-2">{theme.title}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-base font-semibold" style={{ color: "#FFD700" }}>
                        {theme.price}
                      </span>
                      <Link
                        href={`/contact?theme=${theme.id}`}
                        className="text-xs font-semibold text-white px-4 py-2 rounded-full"
                        style={{ backgroundColor: "#C89B3C" }}
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}
