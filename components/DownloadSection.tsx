"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function DownloadSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="download"
      className="relative py-28 overflow-hidden"
      style={{ background: "linear-gradient(135deg, #E8837C 0%, #F5AEA8 40%, #87CEEA 100%)" }}
    >
      {/* Decorativo */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 60 + i * 40,
              height: 60 + i * 40,
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
              background: "rgba(255,255,255,0.07)",
              animation: `float-gentle ${4 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>

      <div ref={ref} className="mx-auto max-w-4xl px-6 relative z-10 text-center">
        {/* Heart pulsing */}
        <motion.div
          className="inline-block mb-6"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, type: "spring", bounce: 0.5 }}
        >
          <div style={{ animation: "heartbeat 1.8s ease-in-out infinite" }}>
            <svg viewBox="0 0 64 64" width="72" height="72">
              <path
                d="M32 56 C32 56 8 40 8 22.5 C8 15 14 10 20.5 10 C25.5 10 29.5 13 32 17 C34.5 13 38.5 10 43.5 10 C50 10 56 15 56 22.5 C56 40 32 56 32 56Z"
                fill="white" opacity={0.9}
              />
              <polyline
                points="13,23 17,23 19,16 22,30 25,19 28,24 31,22 42,22"
                fill="none" stroke="#E8837C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
              />
            </svg>
          </div>
        </motion.div>

        <motion.h2
          className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Acompañando a tu bebé,<br />
          <span style={{ opacity: 0.9 }}>en cada latido</span>
        </motion.h2>

        <motion.p
          className="text-lg md:text-xl text-white mb-10 max-w-lg mx-auto"
          style={{ opacity: 0.88 }}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 0.88, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Descarga TinyCare hoy y transforma la forma en que cuidas a tu bebé. Disponible para iOS y Android.
        </motion.p>

        {/* Store buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {/* App Store */}
          <a
            href="#"
            className="inline-flex items-center gap-3 rounded-2xl px-6 py-4 transition-all duration-200 hover:scale-105 hover:shadow-2xl"
            style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(10px)", color: "white", minWidth: "200px" }}
          >
            <svg viewBox="0 0 24 24" width="28" height="28" fill="white">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            <div className="text-left">
              <p className="text-xs opacity-80">Disponible en</p>
              <p className="text-base font-bold">App Store</p>
            </div>
          </a>

          {/* Google Play */}
          <a
            href="#"
            className="inline-flex items-center gap-3 rounded-2xl px-6 py-4 transition-all duration-200 hover:scale-105 hover:shadow-2xl"
            style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(10px)", color: "white", minWidth: "200px" }}
          >
            <svg viewBox="0 0 24 24" width="28" height="28" fill="white">
              <path d="M3.18 23.76c.3.16.65.19.96.08l11.04-6.38-2.38-2.38-9.62 8.68zm-1.06-20.3a1.33 1.33 0 0 0-.12.56V20c0 .2.04.38.12.56l.06.06L13.32 9.5v-.26L2.18 3.4l-.06.06zM21.64 10.4l-2.64-1.53-2.68 2.67 2.68 2.67 2.66-1.53c.76-.44.76-1.84-.02-2.28zM4.14.32L15.18 6.7l-2.38 2.38L3.18.4c.31-.12.67-.1.96-.08z" />
            </svg>
            <div className="text-left">
              <p className="text-xs opacity-80">Disponible en</p>
              <p className="text-base font-bold">Google Play</p>
            </div>
          </a>
        </motion.div>

        {/* Feature list */}
        <motion.div
          className="flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {[
            "✅ Gratis para empezar",
            "🔒 Datos encriptados",
            "📊 Reportes descargables",
            "🔔 Alertas en tiempo real",
            "👨‍⚕️ Validado médicamente",
          ].map((item) => (
            <span
              key={item}
              className="text-sm font-medium px-3 py-1.5 rounded-full"
              style={{ background: "rgba(255,255,255,0.2)", color: "white" }}
            >
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
