"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const segments = [
  {
    icon: "👨‍👩‍👧",
    title: "Padres primerizos",
    desc: "Tranquilidad total en los primeros meses, los más críticos. Monitorea a tu bebé mientras duerme sin interrumpir su descanso.",
    color: "#E8837C",
    bg: "#FFF0EF",
  },
  {
    icon: "👩‍⚕️",
    title: "Cuidadores",
    desc: "Niñeras y cuidadores tienen acceso completo al estado del bebé, con alertas en tiempo real para actuar de inmediato.",
    color: "#4A8AB5",
    bg: "#EDF7FF",
  },
  {
    icon: "🏥",
    title: "Clínicas pediátricas",
    desc: "Monitoreo profesional para bebés internados o en seguimiento. Historial exportable para el médico pediatra.",
    color: "#87CEEA",
    bg: "#E8F4FB",
  },
  {
    icon: "🏫",
    title: "Guarderías",
    desc: "Gestión integral de múltiples bebés. Panel centralizado para el personal de la guardería con alertas por bebé.",
    color: "#7B68EE",
    bg: "#F0EDFF",
  },
  {
    icon: "🏛️",
    title: "Instituciones de salud",
    desc: "Programas de salud pública para comunidades con acceso limitado a servicios médicos pediátricos.",
    color: "#FF8C3A",
    bg: "#FFF5E4",
  },
];

export default function AudienceSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 bg-white">
      <div ref={ref} className="mx-auto max-w-6xl px-6">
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
            ¿Para quién es?
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4" style={{ color: "#3D5A73" }}>
            Diseñado para <span className="gradient-text">cada cuidador</span>
          </h2>
          <p className="text-lg max-w-md mx-auto" style={{ color: "#6B8FA8" }}>
            Desde padres primerizos hasta clínicas especializadas, TinyCare se adapta a tus necesidades.
          </p>
        </motion.div>

        {/* Cards — 3 arriba, 2 abajo centradas */}
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {segments.slice(0, 3).map((s, i) => (
              <motion.div
                key={s.title}
                className="rounded-3xl p-6 flex flex-col gap-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{ background: s.bg, border: `1px solid ${s.color}28` }}
                initial={{ opacity: 0, y: 36 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.12 }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-sm"
                  style={{ background: "white" }}
                >
                  {s.icon}
                </div>
                <h3 className="text-lg font-bold" style={{ color: "#3D5A73" }}>{s.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#6B8FA8" }}>{s.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:max-w-2xl sm:mx-auto w-full">
            {segments.slice(3).map((s, i) => (
              <motion.div
                key={s.title}
                className="rounded-3xl p-6 flex flex-col gap-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{ background: s.bg, border: `1px solid ${s.color}28` }}
                initial={{ opacity: 0, y: 36 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: (i + 3) * 0.12 }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-sm"
                  style={{ background: "white" }}
                >
                  {s.icon}
                </div>
                <h3 className="text-lg font-bold" style={{ color: "#3D5A73" }}>{s.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#6B8FA8" }}>{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
