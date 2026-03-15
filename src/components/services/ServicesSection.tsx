"use client";

import { motion } from "framer-motion";
import { Cake, Heart, Baby, Diamond, Star, Building2 } from "lucide-react";

const services = [
  { icon: Cake, title: "Birthday", desc: "Magical birthday setups for all ages" },
  { icon: Heart, title: "Anniversary", desc: "Romantic anniversary decorations" },
  { icon: Baby, title: "Baby Shower", desc: "Dreamy baby shower setups" },
  { icon: Diamond, title: "Proposal", desc: "Unforgettable proposal decorations" },
  { icon: Star, title: "Welcome Baby", desc: "Warm welcome baby celebrations" },
  { icon: Building2, title: "Corporate", desc: "Professional corporate event decor" },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
  }),
};

export default function ServicesSection() {
  return (
    <section id="services" style={{ backgroundColor: "#F5F5F5", padding: "80px 24px" }}>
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
            WHAT WE OFFER
          </p>
          <h2 className="text-4xl font-bold" style={{ color: "#1A1A1A", fontSize: "32px" }}>
            Our Services
          </h2>
          <p className="mt-3 text-base" style={{ color: "#6b7280", maxWidth: "480px", margin: "12px auto 0" }}>
            We create stunning decorations for every occasion — big or small
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={cardVariants}
                whileHover={{ y: -4, boxShadow: "0 12px 30px rgba(0,0,0,0.12)" }}
                className="flex flex-col items-center text-center cursor-pointer"
                style={{
                  backgroundColor: "#ffffff",
                  borderRadius: "16px",
                  padding: "28px 20px",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                  transition: "box-shadow 0.2s",
                }}
              >
                <div
                  className="mb-4 flex items-center justify-center rounded-2xl"
                  style={{
                    backgroundColor: "#FDE4EC",
                    width: "60px",
                    height: "60px",
                  }}
                >
                  <Icon size={26} color="#C89B3C" strokeWidth={1.8} />
                </div>
                <h3 className="text-base font-semibold mb-1" style={{ color: "#1A1A1A" }}>
                  {service.title}
                </h3>
                <p className="text-sm" style={{ color: "#6b7280" }}>
                  {service.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
