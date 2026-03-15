"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    event: "Birthday Decoration",
    rating: 5,
    review:
      "Absolutely stunning! ARVDecor transformed my living room into a magical birthday paradise. The golden theme was exactly what I envisioned. Highly recommended!",
  },
  {
    id: 2,
    name: "Rahul & Neha Verma",
    event: "Anniversary Setup",
    rating: 5,
    review:
      "We were blown away by the decorations for our 5th anniversary. The team was professional, punctual, and incredibly creative. 10/10!",
  },
  {
    id: 3,
    name: "Anjali Gupta",
    event: "Baby Shower",
    rating: 5,
    review:
      "The baby shower setup was so beautiful! Pink florals everywhere. The team set everything up in record time. Our guests were amazed!",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} style={{ color: "#FFD700", fontSize: "16px" }}>★</span>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section style={{ padding: "80px 24px", backgroundColor: "#ffffff" }}>
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold mb-2" style={{ color: "#C89B3C", letterSpacing: "0.1em" }}>
            HAPPY CUSTOMERS
          </p>
          <h2 className="font-bold" style={{ color: "#1A1A1A", fontSize: "32px" }}>
            What Our Clients Say
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              whileHover={{ y: -4, boxShadow: "0 12px 30px rgba(0,0,0,0.10)" }}
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid #f0f0f0",
                borderRadius: "16px",
                padding: "24px",
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
              }}
            >
              {/* Quote */}
              <p style={{ color: "#C89B3C", fontSize: "36px", lineHeight: 1, marginBottom: "4px" }}>"</p>
              <p className="text-sm leading-relaxed mb-5" style={{ color: "#4b5563" }}>
                {t.review}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold" style={{ color: "#1A1A1A" }}>{t.name}</p>
                  <p className="text-xs" style={{ color: "#9ca3af" }}>{t.event}</p>
                </div>
                <StarRating count={t.rating} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
