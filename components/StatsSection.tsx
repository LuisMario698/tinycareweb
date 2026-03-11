"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function CountUp({ end, suffix = "", duration = 2000 }: { end: number; suffix?: string; duration?: number }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [inView, end, duration]);

  return (
    <span ref={ref}>
      {val.toLocaleString("es-MX")}
      {suffix}
    </span>
  );
}

const stats = [
  { value: 1,   suffix: ".4 B", prefix: "$", label: "Mercado global 2024", sub: "miles de millones USD", color: "#E8837C" },
  { value: 3,   suffix: ".7 B", prefix: "$", label: "Proyección 2034",     sub: "miles de millones USD", color: "#4A8AB5" },
  { value: 10,  suffix: ".3%",  prefix: "",  label: "Crecimiento anual",   sub: "CAGR 2025–2034",        color: "#87CEEA" },
  { value: 500, suffix: " M",   prefix: "$", label: "Segmento móvil 2024", sub: "miles de millones USD", color: "#7B68EE" },
];

export default function StatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      className="relative py-24 overflow-hidden"
      style={{ background: "linear-gradient(135deg, #3D5A73 0%, #4A8AB5 100%)" }}
    >
      {/* Decorativo */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: `radial-gradient(circle at 20% 50%, rgba(135,206,234,0.15) 0%, transparent 50%),
                          radial-gradient(circle at 80% 50%, rgba(232,131,124,0.12) 0%, transparent 50%)`,
      }} />

      <div ref={ref} className="mx-auto max-w-6xl px-6 relative z-10">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest mb-3 px-3 py-1 rounded-full"
            style={{ background: "rgba(135,206,234,0.2)", color: "#87CEEA", border: "1px solid rgba(135,206,234,0.35)" }}
          >
            Mercado en crecimiento
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Un mercado con enorme potencial
          </h2>
          <p className="text-lg opacity-75 text-white">
            El mercado de wearables de salud infantil crece aceleradamente a nivel global.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="glass-card rounded-3xl p-6 text-center"
              style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)" }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12, ease: "easeOut" }}
            >
              <p
                className="text-3xl md:text-4xl font-extrabold mb-1"
                style={{ color: s.color }}
              >
                {s.prefix}<CountUp end={s.value} suffix={s.suffix} />
              </p>
              <p className="text-sm font-bold text-white mb-1">{s.label}</p>
              <p className="text-xs opacity-60 text-white">{s.sub}</p>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="text-center text-xs mt-8 opacity-50 text-white"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 0.5 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          Fuentes: Global Baby Smart Monitor Market Report 2025–2034 · Infant Wearable Monitor Market Research
        </motion.p>
      </div>
    </section>
  );
}
