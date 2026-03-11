"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    icon: (
      <svg viewBox="0 0 48 48" width="42" height="42">
        <circle cx="24" cy="24" r="22" fill="#FFF0EF" />
        <path d="M24 36 C24 36 10 27 10 17.5 C10 13 13.5 10 17.5 10 C20.5 10 23 12 24 14.5 C25 12 27.5 10 30.5 10 C34.5 10 38 13 38 17.5 C38 27 24 36 24 36Z"
          fill="#E8837C" />
        <polyline points="13,18 16,18 17.5,13 19,23 21,16 23,19.5 25.5,18 35,18"
          fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Ritmo Cardíaco",
    desc: "Sensor MAX30102 monitorea el pulso en tiempo real. Recibe alertas si el ritmo sale de los rangos normales para la edad del bebé.",
    color: "#E8837C",
    bg: "#FFF0EF",
    badge: "Tiempo real",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" width="42" height="42">
        <circle cx="24" cy="24" r="22" fill="#EDF7FF" />
        <text x="24" y="31" fontSize="20" textAnchor="middle" fill="#4A8AB5">O₂</text>
        <circle cx="24" cy="24" r="18" fill="none" stroke="#87CEEA" strokeWidth="2.5" strokeDasharray="80 36" />
      </svg>
    ),
    title: "Oxigenación",
    desc: "Medición precisa del nivel de SpO2 en sangre. Detección temprana de apnea del sueño o problemas respiratorios.",
    color: "#4A8AB5",
    bg: "#EDF7FF",
    badge: "SpO2",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" width="42" height="42">
        <circle cx="24" cy="24" r="22" fill="#FFF5E4" />
        <rect x="20" y="8" width="8" height="22" rx="4" fill="#FFA040" />
        <circle cx="24" cy="34" r="7" fill="#FF6B20" />
        <rect x="21" y="24" width="6" height="12" rx="0" fill="#FF6B20" />
        {[1,2,3].map((i) => (
          <line key={i} x1="30" y1={10 + i*5} x2="33" y2={10 + i*5} stroke="#FFA040" strokeWidth="2" strokeLinecap="round" />
        ))}
      </svg>
    ),
    title: "Temperatura",
    desc: "Sensor MLX90614 infrarojo sin contacto. Detecta fiebre repentina instantáneamente sin despertar a tu bebé.",
    color: "#FF8C3A",
    bg: "#FFF5E4",
    badge: "Sin contacto",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" width="42" height="42">
        <circle cx="24" cy="24" r="22" fill="#F0EDFF" />
        <circle cx="24" cy="22" r="10" fill="none" stroke="#7B68EE" strokeWidth="2.5" />
        <circle cx="28" cy="20" r="3.5" fill="#4A8AB5" />
        <circle cx="29" cy="19" r="1.5" fill="white" />
        <path d="M 15 28 Q 24 36 33 28" fill="none" stroke="#7B68EE" strokeWidth="2" strokeLinecap="round" />
        <path d="M 10 15 Q 12 10 15 12" fill="none" stroke="#7B68EE" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M 38 15 Q 36 10 33 12" fill="none" stroke="#7B68EE" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    title: "Sueño",
    desc: "Acelerómetro MPU6050 para detectar movimiento nocturno. Reportes detallados de calidad y patrones del sueño.",
    color: "#7B68EE",
    bg: "#F0EDFF",
    badge: "Análisis nocturno",
  },
];

export default function FeaturesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="features"
      className="py-24"
      style={{ background: "linear-gradient(180deg, white 0%, #F9FBFF 100%)" }}
    >
      <div ref={ref} className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest mb-3 px-3 py-1 rounded-full"
            style={{ background: "#EDF7FF", color: "#4A8AB5" }}
          >
            Características
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4" style={{ color: "#3D5A73" }}>
            Todo lo que necesitas para cuidar a tu bebé
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "#6B8FA8" }}>
            Cuatro parámetros vitales monitoreados de forma continua, precisa y no invasiva.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              className="rounded-3xl p-6 flex flex-col gap-4 cursor-default transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              style={{ background: "white", border: `1.5px solid ${f.bg}`, boxShadow: "0 4px 20px rgba(74,138,181,0.08)" }}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.12, ease: "easeOut" }}
            >
              {/* Icon */}
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{ background: f.bg }}
              >
                {f.icon}
              </div>

              {/* Badge */}
              <span
                className="inline-block self-start text-xs font-semibold rounded-full px-2.5 py-0.5"
                style={{ background: f.bg, color: f.color }}
              >
                {f.badge}
              </span>

              <div>
                <h3 className="text-lg font-bold mb-2" style={{ color: "#3D5A73" }}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#6B8FA8" }}>{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
