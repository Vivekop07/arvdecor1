"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function BeforeAfterSection() {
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
            TRANSFORMATIONS
          </p>
          <h2 className="font-bold" style={{ color: "#1A1A1A", fontSize: "32px" }}>
            Before & After
          </h2>
          <p className="mt-3 text-sm" style={{ color: "#6b7280" }}>
            Scroll to reveal the transformation ✨
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Before */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl overflow-hidden"
            style={{ height: "380px" }}
          >
            <Image
              src="/images/before-decor.jpg"
              alt="Empty room before ARVDecor decoration"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%)" }}
            />
            <div
              className="absolute top-4 left-4 rounded-full px-4 py-2 text-sm font-semibold text-white"
              style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
            >
              Before
            </div>
            <p className="absolute bottom-5 left-5 text-white font-medium text-sm">Plain, undecorated space</p>
          </motion.div>

          {/* After */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative rounded-2xl overflow-hidden"
            style={{ height: "380px" }}
          >
            <Image
              src="/images/after-decor.jpg"
              alt="Decorated room with ARVDecor's premium decoration setup"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%)" }}
            />
            <div
              className="absolute top-4 left-4 rounded-full px-4 py-2 text-sm font-semibold text-white"
              style={{ backgroundColor: "#C89B3C" }}
            >
              After ✨
            </div>
            <p className="absolute bottom-5 left-5 text-white font-medium text-sm">Transformed by ARVDecor</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
