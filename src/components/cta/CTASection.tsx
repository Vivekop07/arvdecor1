"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function CTASection() {
  return (
    <section style={{ padding: "80px 24px", backgroundColor: "#1A1A1A" }}>
      <div className="container-max text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Emoji accent */}
          <p className="text-5xl mb-4">🎉</p>

          <h2
            className="font-bold mb-4"
            style={{ color: "#ffffff", fontSize: "clamp(28px, 4vw, 44px)", lineHeight: 1.2 }}
          >
            Ready to Make Your{" "}
            <span style={{ color: "#C89B3C" }}>Event Special?</span>
          </h2>

          <p className="text-base mb-8" style={{ color: "#9ca3af", maxWidth: "480px", margin: "0 auto 32px" }}>
            Contact us today and let our team create a magical experience for you and your loved ones.
          </p>

          <div className="flex items-center justify-center gap-4 flex-wrap">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/contact"
                id="cta-book-now"
                className="inline-flex items-center gap-2 font-semibold text-white transition-all"
                style={{
                  backgroundColor: "#C89B3C",
                  borderRadius: "999px",
                  padding: "16px 32px",
                  fontSize: "15px",
                }}
              >
                Book Decoration Now 🎈
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                id="cta-whatsapp"
                className="inline-flex items-center gap-2 font-semibold transition-all"
                style={{
                  border: "1px solid rgba(255,255,255,0.3)",
                  borderRadius: "999px",
                  padding: "16px 32px",
                  fontSize: "15px",
                  color: "#ffffff",
                }}
              >
                💬 WhatsApp Us
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
