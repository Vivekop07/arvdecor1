"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const balloonColors = [
  { name: "Pink", hex: "#F9A8D4" },
  { name: "Gold", hex: "#C89B3C" },
  { name: "Blue", hex: "#60A5FA" },
  { name: "White", hex: "#F3F4F6" },
  { name: "Grey", hex: "#9CA3AF" },
];

const backdrops = ["Floral Wall", "Fairy Lights", "Balloon Arch", "Fabric Draping", "Photo Booth"];

export default function BuildYourDecorSection() {
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedBackdrop, setSelectedBackdrop] = useState(0);

  return (
    <section style={{ padding: "80px 24px", backgroundColor: "#F5F5F5" }}>
      <div className="container-max">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left – Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-semibold mb-2" style={{ color: "#C89B3C", letterSpacing: "0.1em" }}>
              PERSONALIZED DECOR
            </p>
            <h2 className="font-bold mb-4" style={{ color: "#1A1A1A", fontSize: "32px" }}>
              Build Your Own Decor
            </h2>
            <p className="text-base leading-relaxed mb-6" style={{ color: "#6b7280" }}>
              Not finding the perfect theme? Mix and match your favorite colors and backdrops to create your dream decoration.
            </p>
            <ul className="flex flex-col gap-3">
              {["Choose your color palette", "Select your backdrop style", "Share your vision with us", "We make it happen!"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-medium" style={{ color: "#1A1A1A" }}>
                  <span style={{ color: "#C89B3C", fontSize: "18px" }}>✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right – Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl"
            style={{
              backgroundColor: "#ffffff",
              padding: "28px",
              boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
            }}
          >
            {/* Balloon Color */}
            <div className="mb-6">
              <h3 className="text-base font-semibold mb-3" style={{ color: "#1A1A1A" }}>
                🎈 Balloon Color
              </h3>
              <div className="flex gap-3">
                {balloonColors.map((color, i) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(i)}
                    title={color.name}
                    className="relative transition-transform hover:scale-110"
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      backgroundColor: color.hex,
                      border: selectedColor === i ? "3px solid #C89B3C" : "2px solid #e5e7eb",
                      outline: selectedColor === i ? "2px solid #C89B3C" : "none",
                      outlineOffset: "2px",
                      cursor: "pointer",
                    }}
                  />
                ))}
              </div>
              <p className="text-xs mt-2" style={{ color: "#6b7280" }}>
                Selected: <strong style={{ color: "#1A1A1A" }}>{balloonColors[selectedColor].name}</strong>
              </p>
            </div>

            {/* Backdrop */}
            <div className="mb-8">
              <h3 className="text-base font-semibold mb-3" style={{ color: "#1A1A1A" }}>
                🎭 Backdrop Style
              </h3>
              <div className="flex flex-wrap gap-2">
                {backdrops.map((bd, i) => (
                  <button
                    key={bd}
                    onClick={() => setSelectedBackdrop(i)}
                    className="px-3 py-2 rounded-full text-xs font-medium transition-all"
                    style={{
                      backgroundColor: selectedBackdrop === i ? "#C89B3C" : "#F5F5F5",
                      color: selectedBackdrop === i ? "#ffffff" : "#1A1A1A",
                      border: selectedBackdrop === i ? "none" : "1px solid #e5e7eb",
                      cursor: "pointer",
                    }}
                  >
                    {bd}
                  </button>
                ))}
              </div>
            </div>

            {/* Preview Summary */}
            <div
              className="rounded-xl p-4 mb-5"
              style={{ backgroundColor: "#FDE4EC" }}
            >
              <p className="text-xs font-medium" style={{ color: "#C89B3C" }}>Your Selection Preview</p>
              <p className="text-sm font-semibold mt-1" style={{ color: "#1A1A1A" }}>
                {balloonColors[selectedColor].name} balloons + {backdrops[selectedBackdrop]} backdrop
              </p>
            </div>

            {/* CTA */}
            <motion.a
              href="https://wa.me/91XXXXXXXXXX?text=Hi!%20I%20want%20to%20customize%20my%20decor%20with%20%7B${balloonColors[selectedColor].name}%7D%20balloons%20and%20%7B${backdrops[selectedBackdrop]}%7D%20backdrop"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="block text-center font-semibold text-white py-3 rounded-full transition-all"
              style={{ backgroundColor: "#1A1A1A" }}
              id="build-decor-customize"
            >
              Customize My Decor 🎨
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
