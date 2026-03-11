"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.15, ease: "easeOut" } }),
};

export default function WhatIsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const bullets = [
    { icon: "👕", text: "Ropa inteligente con sensores biométricos integrados" },
    { icon: "📡", text: "Transmisión vía Bluetooth / WiFi en tiempo real" },
    { icon: "📱", text: "App móvil y web para padres y cuidadores" },
    { icon: "🔔", text: "Alertas inmediatas ante signos de riesgo" },
  ];

  return (
    <section id="what-is" className="relative bg-white py-24 overflow-hidden">
      <div ref={ref} className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Ilustración izquierda */}
          <motion.div
            className="flex-1 flex justify-center"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="relative w-72 h-72 md:w-80 md:h-80">
              {/* Blob fondo */}
              <div
                className="absolute inset-0 animate-blob"
                style={{
                  background: "linear-gradient(135deg, rgba(135,206,234,0.25) 0%, rgba(232,131,124,0.15) 100%)",
                  borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
                }}
              />

              {/* Tarjeta central ilustrativa */}
              <div
                className="absolute inset-8 rounded-3xl flex flex-col items-center justify-center gap-3 shadow-xl"
                style={{ background: "white" }}
              >
                {/* Baby in onesie illustration */}
                <svg viewBox="0 0 120 120" width="100" height="100">
                  {/* Body */}
                  <ellipse cx="60" cy="75" rx="30" ry="22" fill="#87CEEA" />
                  {/* Diaper */}
                  <ellipse cx="48" cy="83" rx="16" ry="12" fill="white" />
                  {/* Head */}
                  <circle cx="70" cy="47" r="20" fill="#FFD0B0" />
                  {/* Onesie collar */}
                  <ellipse cx="68" cy="61" rx="10" ry="7" fill="#87CEEA" />
                  {/* Hair */}
                  <path d="M 62 30 Q 70 24 78 30" stroke="#C88A60" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                  {/* Eye */}
                  <circle cx="75" cy="45" r="3.5" fill="#4A8AB5" />
                  <circle cx="76" cy="44" r="1.4" fill="white" />
                  {/* Smile */}
                  <path d="M 67 52 Q 71 57 75 52" stroke="#E8837C" strokeWidth="2" fill="none" strokeLinecap="round" />
                  {/* Sensor dot on onesie */}
                  <circle cx="60" cy="75" r="5" fill="#E8837C" opacity={0.85} />
                  <circle cx="60" cy="75" r="3" fill="white" />
                  {/* Signal waves */}
                  <path d="M 68 72 Q 74 70 74 75 Q 74 80 68 78" fill="none" stroke="#4A8AB5" strokeWidth="1.8" strokeLinecap="round" opacity={0.7} />
                  <path d="M 72 69 Q 81 67 81 75 Q 81 83 72 81" fill="none" stroke="#4A8AB5" strokeWidth="1.5" strokeLinecap="round" opacity={0.4} />
                </svg>
                <p className="text-xs font-semibold text-center px-3" style={{ color: "#4A8AB5" }}>
                  Ropa inteligente TinyCare
                </p>
              </div>
            </div>
          </motion.div>

          {/* Texto derecha */}
          <div className="flex-1">
            <motion.span
              className="inline-block text-xs font-bold uppercase tracking-widest mb-3 px-3 py-1 rounded-full"
              style={{ background: "#FFF0EF", color: "#E8837C" }}
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
            >
              ¿Qué es TinyCare?
            </motion.span>

            <motion.h2
              className="text-3xl md:text-4xl font-extrabold leading-tight mb-4"
              style={{ color: "#3D5A73" }}
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
            >
              El primer monitor de salud{" "}
              <span className="gradient-text">integrado en la ropa</span> de tu bebé
            </motion.h2>

            <motion.p
              className="text-base md:text-lg leading-relaxed mb-7"
              style={{ color: "#6B8FA8" }}
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
            >
              TinyCare es una solución no invasiva que combina <strong>tecnología textil</strong> con{" "}
              <strong>sensores biométricos de alta precisión</strong>. La prenda detecta signos vitales
              en tiempo real y los envía directo a tu celular, sin cables, sin incomodidad y sin
              interrumpir el sueño de tu bebé.
            </motion.p>

            <div className="flex flex-col gap-3">
              {bullets.map((b, i) => (
                <motion.div
                  key={b.text}
                  className="flex items-start gap-3 rounded-xl px-4 py-3"
                  style={{ background: "#F9FBFF", border: "1px solid rgba(135,206,234,0.25)" }}
                  custom={i + 3}
                  variants={fadeUp}
                  initial="hidden"
                  animate={inView ? "visible" : "hidden"}
                >
                  <span className="text-xl mt-0.5">{b.icon}</span>
                  <span className="text-sm font-medium" style={{ color: "#3D5A73" }}>{b.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
