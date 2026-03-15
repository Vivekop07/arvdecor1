import type { Metadata } from "next";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Gallery – ARVDecor | Real Decoration Photos",
  description:
    "Browse ARVDecor's gallery of real decoration photos — birthdays, anniversaries, baby showers, proposals and more across Noida & Delhi NCR.",
};

const galleryImages = [
  { src: "/images/themes/golden-theme.jpg", alt: "Golden birthday decoration by ARVDecor" },
  { src: "/images/themes/pink-theme.jpg", alt: "Pink princess birthday setup by ARVDecor" },
  { src: "/images/themes/blue-theme.jpg", alt: "Royal blue anniversary decoration by ARVDecor" },
  { src: "/images/themes/floral-theme.jpg", alt: "Floral garden baby shower setup by ARVDecor" },
  { src: "/images/themes/rustic-theme.jpg", alt: "Rustic love anniversary decoration by ARVDecor" },
  { src: "/images/themes/starnight-theme.jpg", alt: "Star night proposal decoration by ARVDecor" },
  { src: "/images/before-decor.jpg", alt: "Before decoration setup by ARVDecor" },
  { src: "/images/after-decor.jpg", alt: "After decoration transformation by ARVDecor" },
  { src: "/images/hero-decor.jpg", alt: "Premium event decoration by ARVDecor" },
];

export default function GalleryPage() {
  return (
    <main>
      <Navbar />
      <div style={{ paddingTop: "80px" }}>
        {/* Header */}
        <div className="text-center py-16 px-6" style={{ backgroundColor: "#F5F5F5" }}>
          <p className="text-sm font-semibold mb-2" style={{ color: "#C89B3C", letterSpacing: "0.1em" }}>
            OUR WORK
          </p>
          <h1 className="text-4xl font-bold mb-3" style={{ color: "#1A1A1A" }}>
            Decoration Gallery
          </h1>
          <p className="text-base" style={{ color: "#6b7280" }}>
            Real photos from real celebrations — every setup crafted with love
          </p>
        </div>

        {/* Image Grid */}
        <section style={{ padding: "48px 24px", backgroundColor: "#ffffff" }}>
          <div className="container-max">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {galleryImages.map((img, i) => (
                <div
                  key={i}
                  className="relative group overflow-hidden"
                  style={{
                    borderRadius: "12px",
                    height: "280px",
                    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                  }}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ backgroundColor: "rgba(200,155,60,0.15)" }}
                  />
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
