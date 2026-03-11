"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Inicio",         href: "#hero" },
    { label: "Características", href: "#features" },
    { label: "Cómo funciona",  href: "#how-it-works" },
    { label: "Descargar",      href: "#download" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-card shadow-sm" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2 select-none">
          <svg viewBox="0 0 44 44" width="38" height="38" xmlns="http://www.w3.org/2000/svg">
            {/* Corazón */}
            <path
              d="M22 38 C22 38 5 26 5 14.5 C5 9.5 9 6 13.5 6 C17 6 20 8 22 11 C24 8 27 6 30.5 6 C35 6 39 9.5 39 14.5 C39 26 22 38 22 38Z"
              fill="none" stroke="#E8837C" strokeWidth="2.8" strokeLinejoin="round"
            />
            {/* ECG line inside heart */}
            <polyline
              points="9,16 13,16 15,11 17,21 20,14 22,18 25,16 35,16"
              fill="none" stroke="#E8837C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            />
            {/* Baby circle */}
            <circle cx="27" cy="20" r="8" fill="#87CEEA" opacity={0.9} />
            <circle cx="27" cy="17.5" r="5" fill="#FFD0B0" />
            <circle cx="29" cy="17" r="1.2" fill="#4A8AB5" />
            <path d="M 25.5 20 Q 27 22 29 20" stroke="#E8837C" strokeWidth="1" fill="none" strokeLinecap="round" />
          </svg>
          <span className="text-lg font-bold leading-none">
            <span style={{ color: "#E8837C" }}>Tiny</span>
            <span style={{ color: "#4A8AB5" }}>Care</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium transition-colors duration-200"
                style={{ color: "#3D5A73" }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#E8837C")}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#3D5A73")}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#download"
          className="hidden md:inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:scale-105 hover:shadow-lg"
          style={{ background: "linear-gradient(135deg, #E8837C, #F5AEA8)" }}
        >
          Descargar App
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-lg"
          style={{ color: "#3D5A73" }}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menú"
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen
              ? <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" />
              : <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass-card border-t px-6 py-4" style={{ borderColor: "rgba(135,206,234,0.3)" }}>
          <ul className="flex flex-col gap-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-base font-medium block py-1"
                  style={{ color: "#3D5A73" }}
                  onClick={() => setMobileOpen(false)}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#download"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-white"
                style={{ background: "linear-gradient(135deg, #E8837C, #F5AEA8)" }}
                onClick={() => setMobileOpen(false)}
              >
                Descargar App
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
