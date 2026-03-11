"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    num: "01",
    icon: "👕",
    title: "La prenda detecta",
    desc: "Los sensores integrados en la ropa inteligente capturan ritmo cardíaco, SpO2, temperatura y movimiento del bebé de forma continua.",
    color: "#87CEEA",
    bg: "#EDF7FF",
  },
  {
    num: "02",
    icon: "📡",
    title: "Transmite los datos",
    desc: "La placa Arduino LilyPad envía los datos vía Bluetooth o WiFi de forma segura y encriptada hacia la aplicación.",
    color: "#E8837C",
    bg: "#FFF0EF",
  },
  {
    num: "03",
    icon: "🔔",
    title: "Tú recibe alertas",
    desc: "La app muestra estadísticas en tiempo real, historial de sueño y te envía notificaciones instantáneas si detecta algo inusual.",
    color: "#4A8AB5",
    bg: "#E8F4FB",
  },
];

export default function HowItWorksSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="how-it-works"
      className="relative py-24 overflow-hidden"
      style={{ background: "#F9FBFF" }}
    >
      {/* Blob decorativo */}
      <div
        className="absolute top-0 right-0 w-96 h-96 opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, #87CEEA, transparent)", filter: "blur(60px)" }}
      />

      <div ref={ref} className="mx-auto max-w-6xl px-6">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest mb-3 px-3 py-1 rounded-full"
            style={{ background: "#FFF0EF", color: "#E8837C" }}
          >
            ¿Cómo funciona?
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4" style={{ color: "#3D5A73" }}>
            Simple para ti,{" "}
            <span className="gradient-text">poderoso para tu bebé</span>
          </h2>
          <p className="text-lg max-w-md mx-auto" style={{ color: "#6B8FA8" }}>
            Solo 3 pasos para tener monitoreo médico profesional en casa.
          </p>
        </motion.div>

        <div className="relative flex flex-col lg:flex-row gap-8 items-stretch">
          {/* Línea conectora en desktop */}
          <div
            className="hidden lg:block absolute top-16 left-[16.5%] right-[16.5%] h-0.5 pointer-events-none"
            style={{ background: "linear-gradient(90deg, #87CEEA, #E8837C, #4A8AB5)", opacity: 0.35 }}
          />

          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              className="flex-1 flex flex-col items-center text-center relative"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.2, ease: "easeOut" }}
            >
              {/* Number circle */}
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-extrabold text-white shadow-lg mb-6 relative z-10"
                style={{ background: `linear-gradient(135deg, ${s.color}, ${s.color}99)` }}
              >
                {s.num}
              </div>

              <div
                className="w-full rounded-3xl p-7 flex flex-col items-center gap-4 h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{ background: "white", border: `1.5px solid ${s.bg}`, boxShadow: "0 4px 24px rgba(74,138,181,0.07)" }}
              >
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl"
                  style={{ background: s.bg }}
                >
                  {s.icon}
                </div>
                <h3 className="text-xl font-bold" style={{ color: "#3D5A73" }}>{s.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#6B8FA8" }}>{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech stack badge */}
        <motion.div
          className="mt-12 flex flex-wrap gap-3 justify-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          {["Arduino LilyPad", "MAX30102", "MLX90614", "MPU6050", "Bluetooth / WiFi"].map((t) => (
            <span
              key={t}
              className="text-xs font-semibold px-3 py-1.5 rounded-full"
              style={{ background: "white", color: "#4A8AB5", border: "1px solid rgba(135,206,234,0.5)" }}
            >
              {t}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Ola inferior */}
      <div className="section-divider">
        <svg viewBox="0 0 1200 50" preserveAspectRatio="none" style={{ width: "100%", height: "50px", display: "block" }}>
          <path d="M0,0 C400,50 800,0 1200,40 L1200,50 L0,50 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
