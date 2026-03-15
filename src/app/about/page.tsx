import type { Metadata } from "next";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

export const metadata: Metadata = {
  title: "About Us – ARVDecor | Premium Event Decorators",
  description:
    "Learn about ARVDecor — 5+ years of crafting stunning event decorations for birthdays, anniversaries, baby showers and more across Noida, Delhi NCR.",
};

const stats = [
  { value: "500+", label: "Events Decorated" },
  { value: "5+", label: "Years Experience" },
  { value: "4.9★", label: "Average Rating" },
  { value: "100%", label: "Customer Satisfaction" },
];

const locations = ["Noida", "Greater Noida", "Ghaziabad", "Delhi NCR", "Indirapuram", "Vaishali"];

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <div style={{ paddingTop: "80px" }}>
        {/* Header */}
        <div className="text-center py-16 px-6" style={{ backgroundColor: "#F5F5F5" }}>
          <p className="text-sm font-semibold mb-2" style={{ color: "#C89B3C", letterSpacing: "0.1em" }}>
            WHO WE ARE
          </p>
          <h1 className="text-4xl font-bold mb-3" style={{ color: "#1A1A1A" }}>
            About ARVDecor
          </h1>
          <p className="text-base" style={{ color: "#6b7280", maxWidth: "500px", margin: "0 auto" }}>
            Turning your celebrations into unforgettable memories since 2019
          </p>
        </div>

        {/* Story Section */}
        <section style={{ padding: "64px 24px", backgroundColor: "#ffffff" }}>
          <div className="container-max">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-sm font-semibold mb-2" style={{ color: "#C89B3C", letterSpacing: "0.1em" }}>
                  OUR STORY
                </p>
                <h2 className="text-3xl font-bold mb-4" style={{ color: "#1A1A1A" }}>
                  Crafting Magic for Every Celebration
                </h2>
                <p className="text-base leading-relaxed mb-4" style={{ color: "#4b5563" }}>
                  ARVDecor was founded with a simple mission — to make every celebration magical. We started in 2019 with birthday decorations in Noida and have grown into one of the most trusted decoration services across Delhi NCR.
                </p>
                <p className="text-base leading-relaxed" style={{ color: "#4b5563" }}>
                  Our team of passionate decorators brings creativity, precision, and love to every event. From intimate birthday setups to grand anniversary celebrations, we handle every detail so you can focus on celebrating.
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-5">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="text-center p-6 rounded-2xl"
                    style={{ backgroundColor: "#F5F5F5" }}
                  >
                    <p className="text-3xl font-bold mb-1" style={{ color: "#C89B3C" }}>{stat.value}</p>
                    <p className="text-sm" style={{ color: "#6b7280" }}>{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Locations */}
        <section style={{ padding: "64px 24px", backgroundColor: "#F5F5F5" }}>
          <div className="container-max text-center">
            <p className="text-sm font-semibold mb-2" style={{ color: "#C89B3C", letterSpacing: "0.1em" }}>
              SERVICE AREAS
            </p>
            <h2 className="text-3xl font-bold mb-8" style={{ color: "#1A1A1A" }}>
              Where We Operate
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              {locations.map((city) => (
                <span
                  key={city}
                  className="px-5 py-2 rounded-full text-sm font-medium"
                  style={{ backgroundColor: "#ffffff", color: "#1A1A1A", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}
                >
                  📍 {city}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section style={{ padding: "64px 24px", backgroundColor: "#ffffff" }}>
          <div className="container-max text-center">
            <h2 className="text-3xl font-bold mb-10" style={{ color: "#1A1A1A" }}>
              Why Choose ARVDecor?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { emoji: "🎨", title: "Creative Setups", desc: "Unique, customized decoration themes for every occasion" },
                { emoji: "⚡", title: "On-Time Service", desc: "We set up before your guests arrive, every single time" },
                { emoji: "💰", title: "Affordable Pricing", desc: "Premium quality decorations at prices that don't break the bank" },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl"
                  style={{ backgroundColor: "#F5F5F5" }}
                >
                  <p className="text-4xl mb-3">{item.emoji}</p>
                  <h3 className="text-base font-bold mb-2" style={{ color: "#1A1A1A" }}>{item.title}</h3>
                  <p className="text-sm" style={{ color: "#6b7280" }}>{item.desc}</p>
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
