"use client";

import { motion } from "framer-motion";
import { Palette, CalendarCheck, Sparkles } from "lucide-react";

const steps = [
  {
    icon: Palette,
    number: "01",
    title: "Choose Theme",
    desc: "Browse our collection of beautiful decoration themes and pick one that matches your vision.",
  },
  {
    icon: CalendarCheck,
    number: "02",
    title: "Select Date & Location",
    desc: "Share your event date and venue. We serve Noida, Greater Noida, Ghaziabad & Delhi NCR.",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "Our Team Decorates",
    desc: "Our expert decoration team sets everything up perfectly — you just show up and celebrate!",
  },
];

export default function HowItWorksSection() {
  return (
    <section style={{ padding: "80px 24px", backgroundColor: "#F5F5F5" }}>
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-sm font-semibold mb-2" style={{ color: "#C89B3C", letterSpacing: "0.1em" }}>
            SIMPLE PROCESS
          </p>
          <h2 className="font-bold" style={{ color: "#1A1A1A", fontSize: "32px" }}>
            How It Works
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector line (desktop) */}
          <div
            className="hidden md:block absolute top-10 left-[16%] right-[16%] h-0.5"
            style={{ backgroundColor: "#C89B3C", opacity: 0.3 }}
          />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="flex flex-col items-center text-center relative"
              >
                {/* Icon Circle */}
                <div
                  className="flex items-center justify-center rounded-full mb-6 relative"
                  style={{
                    width: "80px",
                    height: "80px",
                    backgroundColor: "#ffffff",
                    boxShadow: "0 4px 20px rgba(200,155,60,0.2)",
                    border: "2px solid #C89B3C",
                  }}
                >
                  <Icon size={32} color="#C89B3C" strokeWidth={1.6} />
                  {/* Step number badge */}
                  <span
                    className="absolute -top-2 -right-2 text-xs font-bold text-white rounded-full w-5 h-5 flex items-center justify-center"
                    style={{ backgroundColor: "#C89B3C", fontSize: "10px" }}
                  >
                    {step.number}
                  </span>
                </div>

                <h3 className="text-lg font-bold mb-2" style={{ color: "#1A1A1A" }}>
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#6b7280", maxWidth: "260px" }}>
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
