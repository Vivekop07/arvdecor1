import type { Metadata } from "next";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import { Phone, MessageCircle, Instagram, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us – ARVDecor | Book Decorations in Noida, Delhi NCR",
  description:
    "Contact ARVDecor to book event decorations in Noida, Greater Noida, Ghaziabad & Delhi NCR. Call, WhatsApp, or message us on Instagram.",
};

export default function ContactPage() {
  return (
    <main>
      <Navbar />
      <div style={{ paddingTop: "80px" }}>
        {/* Header */}
        <div className="text-center py-16 px-6" style={{ backgroundColor: "#F5F5F5" }}>
          <p className="text-sm font-semibold mb-2" style={{ color: "#C89B3C", letterSpacing: "0.1em" }}>
            LET'S TALK
          </p>
          <h1 className="text-4xl font-bold mb-3" style={{ color: "#1A1A1A" }}>
            Get In Touch
          </h1>
          <p className="text-base" style={{ color: "#6b7280" }}>
            Ready to book? We'd love to help you plan the perfect celebration.
          </p>
        </div>

        <section style={{ padding: "64px 24px", backgroundColor: "#ffffff" }}>
          <div className="container-max">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div>
                <h2 className="text-2xl font-bold mb-6" style={{ color: "#1A1A1A" }}>
                  Contact Information
                </h2>
                <div className="flex flex-col gap-5">
                  {/* Phone */}
                  <a
                    href="tel:+91XXXXXXXXXX"
                    className="flex items-center gap-4 p-5 rounded-2xl transition-all hover:shadow-md"
                    style={{ backgroundColor: "#F5F5F5" }}
                    id="contact-phone"
                  >
                    <div
                      className="flex items-center justify-center rounded-xl"
                      style={{ backgroundColor: "#FDE4EC", width: "48px", height: "48px", flexShrink: 0 }}
                    >
                      <Phone size={20} color="#C89B3C" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold mb-0.5" style={{ color: "#C89B3C" }}>CALL US</p>
                      <p className="text-base font-semibold" style={{ color: "#1A1A1A" }}>+91 XXXXX XXXXX</p>
                      <p className="text-xs" style={{ color: "#6b7280" }}>Tap to call</p>
                    </div>
                  </a>

                  {/* WhatsApp */}
                  <a
                    href="https://wa.me/91XXXXXXXXXX?text=Hi!%20I%20want%20to%20book%20a%20decoration%20with%20ARVDecor."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-5 rounded-2xl transition-all hover:shadow-md"
                    style={{ backgroundColor: "#F5F5F5" }}
                    id="contact-whatsapp"
                  >
                    <div
                      className="flex items-center justify-center rounded-xl"
                      style={{ backgroundColor: "#dcfce7", width: "48px", height: "48px", flexShrink: 0 }}
                    >
                      <MessageCircle size={20} color="#16a34a" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold mb-0.5" style={{ color: "#16a34a" }}>WHATSAPP</p>
                      <p className="text-base font-semibold" style={{ color: "#1A1A1A" }}>Chat with us</p>
                      <p className="text-xs" style={{ color: "#6b7280" }}>Usually replies in minutes</p>
                    </div>
                  </a>

                  {/* Instagram */}
                  <a
                    href="https://instagram.com/arvdecor"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-5 rounded-2xl transition-all hover:shadow-md"
                    style={{ backgroundColor: "#F5F5F5" }}
                    id="contact-instagram"
                  >
                    <div
                      className="flex items-center justify-center rounded-xl"
                      style={{ backgroundColor: "#fce7f3", width: "48px", height: "48px", flexShrink: 0 }}
                    >
                      <Instagram size={20} color="#ec4899" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold mb-0.5" style={{ color: "#ec4899" }}>INSTAGRAM</p>
                      <p className="text-base font-semibold" style={{ color: "#1A1A1A" }}>@arvdecor</p>
                      <p className="text-xs" style={{ color: "#6b7280" }}>Follow us for inspiration</p>
                    </div>
                  </a>

                  {/* Hours */}
                  <div
                    className="flex items-center gap-4 p-5 rounded-2xl"
                    style={{ backgroundColor: "#F5F5F5" }}
                  >
                    <div
                      className="flex items-center justify-center rounded-xl"
                      style={{ backgroundColor: "#fef3c7", width: "48px", height: "48px", flexShrink: 0 }}
                    >
                      <Clock size={20} color="#d97706" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold mb-0.5" style={{ color: "#d97706" }}>WORKING HOURS</p>
                      <p className="text-base font-semibold" style={{ color: "#1A1A1A" }}>Mon – Sun: 9 AM – 9 PM</p>
                      <p className="text-xs" style={{ color: "#6b7280" }}>Available on holidays too</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Service Locations + CTA */}
              <div>
                <h2 className="text-2xl font-bold mb-6" style={{ color: "#1A1A1A" }}>
                  Service Locations
                </h2>
                <div
                  className="rounded-2xl p-6 mb-6"
                  style={{ backgroundColor: "#F5F5F5" }}
                >
                  {["Noida", "Greater Noida", "Ghaziabad", "Delhi NCR", "Indirapuram", "Vaishali"].map((city) => (
                    <div key={city} className="flex items-center gap-3 py-2.5" style={{ borderBottom: "1px solid #e5e7eb" }}>
                      <MapPin size={14} color="#C89B3C" />
                      <span className="text-sm font-medium" style={{ color: "#1A1A1A" }}>{city}</span>
                    </div>
                  ))}
                </div>

                {/* CTA box */}
                <div
                  className="rounded-2xl p-6 text-center"
                  style={{ backgroundColor: "#1A1A1A" }}
                >
                  <p className="text-3xl mb-3">🎉</p>
                  <h3 className="text-xl font-bold text-white mb-2">Ready to Book?</h3>
                  <p className="text-sm mb-4" style={{ color: "#9ca3af" }}>
                    WhatsApp us for instant quotes and booking confirmation
                  </p>
                  <a
                    href="https://wa.me/91XXXXXXXXXX?text=Hi!%20I%20want%20to%20book%20an%20event%20decoration."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-semibold text-white rounded-full px-6 py-3 transition-all hover:opacity-90"
                    style={{ backgroundColor: "#C89B3C" }}
                    id="contact-book-whatsapp"
                  >
                    <MessageCircle size={16} />
                    Book via WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}
