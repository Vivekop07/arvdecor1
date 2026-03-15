"use client";

import Link from "next/link";
import { Phone, Instagram, MessageCircle, MapPin } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/themes", label: "Themes" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const cities = ["Noida", "Greater Noida", "Ghaziabad", "Delhi NCR", "Indirapuram"];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#1A1A1A", color: "#ffffff", padding: "60px 24px 24px" }}>
      <div className="container-max">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-3">
              ARV<span style={{ color: "#C89B3C" }}>Decor</span>
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: "#9ca3af" }}>
              Premium event decoration services for birthdays, anniversaries, baby showers, proposals & corporate events.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider" style={{ color: "#C89B3C" }}>
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-yellow-500"
                    style={{ color: "#9ca3af" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider" style={{ color: "#C89B3C" }}>
              Contact Us
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href="tel:+91XXXXXXXXXX"
                  className="flex items-center gap-2 text-sm hover:text-yellow-500 transition-colors"
                  style={{ color: "#9ca3af" }}
                >
                  <Phone size={14} />
                  +91 XXXXX XXXXX
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/91XXXXXXXXXX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm hover:text-yellow-500 transition-colors"
                  style={{ color: "#9ca3af" }}
                >
                  <MessageCircle size={14} />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/arvdecor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm hover:text-yellow-500 transition-colors"
                  style={{ color: "#9ca3af" }}
                >
                  <Instagram size={14} />
                  @arvdecor
                </a>
              </li>
            </ul>
          </div>

          {/* Cities */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider" style={{ color: "#C89B3C" }}>
              Cities We Serve
            </h4>
            <ul className="flex flex-col gap-2">
              {cities.map((city) => (
                <li key={city} className="flex items-center gap-2 text-sm" style={{ color: "#9ca3af" }}>
                  <MapPin size={12} color="#C89B3C" />
                  {city}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "24px" }}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs" style={{ color: "#6b7280" }}>
              © {new Date().getFullYear()} ARVDecor. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/arvdecor"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-yellow-500"
                style={{ color: "#6b7280" }}
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-yellow-500"
                style={{ color: "#6b7280" }}
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
              <a
                href="tel:+91XXXXXXXXXX"
                className="transition-colors hover:text-yellow-500"
                style={{ color: "#6b7280" }}
                aria-label="Phone"
              >
                <Phone size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
