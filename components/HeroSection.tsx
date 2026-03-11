"use client";

import { useEffect, useRef } from "react";
import CrawlingBaby from "./CrawlingBaby";

export default function HeroSection() {
  const ecgRef = useRef<SVGPolylineElement>(null);

  useEffect(() => {
    const el = ecgRef.current;
    if (!el) return;
    const length = el.getTotalLength?.() ?? 420;
    el.style.strokeDasharray = String(length);
    el.style.strokeDashoffset = String(length);
    el.style.animation = `ecg-draw 2.2s ease forwards`;
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(160deg, #F9FBFF 0%, #EDF7FF 40%, #FFF0EF 100%)" }}
    >
      {/* Blobs decorativos */}
      <div
        className="absolute top-20 left-10 w-72 h-72 opacity-20 animate-blob"
        style={{ background: "radial-gradient(circle, #87CEEA, transparent)", borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%", filter: "blur(40px)" }}
      />
      <div
        className="absolute bottom-32 right-10 w-80 h-80 opacity-15 animate-blob"
        style={{ background: "radial-gradient(circle, #E8837C, transparent)", borderRadius: "30% 60% 70% 40% / 50% 60% 30% 60%", filter: "blur(50px)", animationDelay: "3s" }}
      />

      {/* Burbujas flotantes */}
      {[
        { size: 10, x: "12%", y: "25%", delay: "0s",   color: "#87CEEA" },
        { size: 7,  x: "85%", y: "20%", delay: "1.2s", color: "#E8837C" },
        { size: 13, x: "75%", y: "60%", delay: "0.6s", color: "#87CEEA" },
        { size: 8,  x: "20%", y: "70%", delay: "2s",   color: "#F5AEA8" },
        { size: 6,  x: "55%", y: "15%", delay: "1.8s", color: "#4A8AB5" },
      ].map((b, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: b.size * 2,
            height: b.size * 2,
            left: b.x,
            top: b.y,
            background: b.color,
            opacity: 0.35,
            animation: `float-gentle ${3 + i * 0.5}s ease-in-out infinite`,
            animationDelay: b.delay,
          }}
        />
      ))}

      {/* Contenido principal */}
      <div className="relative z-20 mx-auto max-w-6xl px-6 py-24 flex flex-col lg:flex-row items-center gap-16">
        {/* Texto */}
        <div className="flex-1 text-center lg:text-left">
          {/* Badge */}
          <span
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold mb-6"
            style={{ background: "rgba(135,206,234,0.18)", color: "#4A8AB5", border: "1px solid rgba(135,206,234,0.4)" }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ background: "#4A8AB5", animation: "pulse-ring 1.5s ease-out infinite" }}
            />
            Monitoreo en tiempo real
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-5">
            <span style={{ color: "#3D5A73" }}>Cuida a tu bebé</span>
            <br />
            <span className="gradient-text">en cada latido</span>
          </h1>

          <p className="text-lg md:text-xl leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8" style={{ color: "#6B8FA8" }}>
            TinyCare convierte la ropa de tu bebé en un monitor inteligente. Ritmo cardíaco,
            oxigenación, temperatura y sueño — todo en tu celular, 24/7.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <a
              href="#download"
              className="inline-flex items-center gap-3 rounded-full px-8 py-3.5 text-base font-bold text-white shadow-lg transition-all duration-200 hover:scale-105 hover:shadow-xl"
              style={{ background: "linear-gradient(135deg, #E8837C 0%, #F5AEA8 100%)" }}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="white">
                <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
              </svg>
              Descargar App
            </a>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-base font-semibold transition-all duration-200 hover:scale-105"
              style={{ color: "#4A8AB5", border: "2px solid #87CEEA", background: "rgba(135,206,234,0.08)" }}
            >
              Ver características
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex items-center gap-6 mt-8 justify-center lg:justify-start">
            {[
              { icon: "🔒", label: "Datos seguros" },
              { icon: "⚡", label: "Tiempo real" },
              { icon: "📱", label: "iOS & Android" },
            ].map((b) => (
              <div key={b.label} className="flex items-center gap-1.5 text-sm" style={{ color: "#6B8FA8" }}>
                <span>{b.icon}</span>
                <span>{b.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Ilustración / monitor mockup */}
        <div className="flex-1 flex items-center justify-center relative">
          {/* Phone mockup */}
          <div
            className="relative w-64 md:w-72 rounded-3xl shadow-2xl p-1"
            style={{ background: "linear-gradient(145deg, #87CEEA, #4A8AB5)" }}
          >
            <div className="rounded-3xl overflow-hidden" style={{ background: "#F0F8FF" }}>
              {/* Status bar */}
              <div className="h-7 flex items-center justify-between px-5 text-xs font-medium" style={{ background: "#4A8AB5", color: "white" }}>
                <span>9:41</span>
                <span>TinyCare</span>
                <span>●●●</span>
              </div>

              {/* Baby name */}
              <div className="px-5 pt-4 pb-2">
                <p className="text-xs font-semibold" style={{ color: "#6B8FA8" }}>Monitoreando a</p>
                <p className="text-lg font-bold" style={{ color: "#3D5A73" }}>Sofía 👶</p>
              </div>

              {/* Heart rate card */}
              <div className="mx-4 mb-3 rounded-2xl p-4" style={{ background: "white", boxShadow: "0 2px 12px rgba(74,138,181,0.12)" }}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold" style={{ color: "#6B8FA8" }}>Ritmo Cardíaco</span>
                  <span className="text-xs rounded-full px-2 py-0.5 font-semibold" style={{ background: "#FFF0EF", color: "#E8837C" }}>Normal</span>
                </div>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-extrabold" style={{ color: "#E8837C" }}>124</span>
                  <span className="text-sm mb-1" style={{ color: "#6B8FA8" }}>bpm</span>
                  <div className="ml-auto" style={{ animation: "heartbeat 1.8s ease-in-out infinite" }}>
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="#E8837C">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </div>
                </div>
                {/* ECG mini */}
                <svg viewBox="0 0 180 40" width="100%" height="35" className="mt-2">
                  <polyline
                    ref={ecgRef}
                    points="0,20 20,20 30,20 38,5 42,35 46,15 52,20 70,20 78,8 82,32 86,20 100,20 108,5 114,35 118,18 126,20 160,20 168,8 174,32 178,20 180,20"
                    fill="none"
                    stroke="#E8837C"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Small metrics grid */}
              <div className="grid grid-cols-3 gap-2 mx-4 mb-4">
                {[
                  { label: "O₂", value: "98%", color: "#4A8AB5", bg: "#EDF7FF" },
                  { label: "Temp.", value: "36.7°", color: "#E8837C", bg: "#FFF0EF" },
                  { label: "Sueño", value: "6h", color: "#5BAED0", bg: "#EDF7FF" },
                ].map((m) => (
                  <div key={m.label} className="rounded-xl p-2.5 text-center" style={{ background: m.bg }}>
                    <p className="text-xs font-semibold" style={{ color: m.color }}>{m.label}</p>
                    <p className="text-sm font-bold" style={{ color: "#3D5A73" }}>{m.value}</p>
                  </div>
                ))}
              </div>

              {/* Alert status */}
              <div className="mx-4 mb-4 rounded-xl px-3 py-2 flex items-center gap-2" style={{ background: "#E6F7F0" }}>
                <span className="text-base">✅</span>
                <span className="text-xs font-medium" style={{ color: "#2E7D56" }}>Todo está bien — bebé dormida</span>
              </div>
            </div>
          </div>

          {/* Pulse rings around phone */}
          <div
            className="absolute inset-0 rounded-3xl pointer-events-none"
            style={{
              margin: "-16px",
              border: "2px solid rgba(135,206,234,0.35)",
              borderRadius: "32px",
              animation: "pulse-ring 2.5s ease-out infinite",
            }}
          />
          <div
            className="absolute inset-0 rounded-3xl pointer-events-none"
            style={{
              margin: "-16px",
              border: "2px solid rgba(232,131,124,0.25)",
              borderRadius: "32px",
              animation: "pulse-ring 2.5s ease-out infinite 1.25s",
            }}
          />
        </div>
      </div>

      {/* Piso / suelo para el bebé */}
      <div
        className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
        style={{ background: "linear-gradient(to top, rgba(135,206,234,0.15), transparent)" }}
      />

      {/* Bebé gateando */}
      <CrawlingBaby />

      {/* Ola inferior */}
      <div className="section-divider">
        <svg viewBox="0 0 1200 60" preserveAspectRatio="none" style={{ width: "100%", height: "60px", display: "block" }}>
          <path d="M0,60 C300,0 900,60 1200,20 L1200,60 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
