export default function Footer() {
  const year = new Date().getFullYear();

  const links = {
    Producto: ["Características", "Cómo funciona", "Descargar App", "Precios"],
    Empresa: ["Nosotros", "Blog", "Prensa", "Contacto"],
    Legal: ["Privacidad", "Términos de uso", "Cookies"],
  };

  return (
    <footer style={{ background: "#2A3F52", color: "white" }}>
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col lg:flex-row gap-12 mb-12">
          {/* Brand */}
          <div className="flex-1 max-w-xs">
            <div className="flex items-center gap-2 mb-4">
              <svg viewBox="0 0 44 44" width="36" height="36" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M22 38 C22 38 5 26 5 14.5 C5 9.5 9 6 13.5 6 C17 6 20 8 22 11 C24 8 27 6 30.5 6 C35 6 39 9.5 39 14.5 C39 26 22 38 22 38Z"
                  fill="none" stroke="#E8837C" strokeWidth="2.5" strokeLinejoin="round"
                />
                <polyline
                  points="9,16 13,16 15,11 17,21 20,14 22,18 25,16 35,16"
                  fill="none" stroke="#E8837C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
                />
                <circle cx="27" cy="20" r="7.5" fill="#87CEEA" opacity={0.85} />
                <circle cx="27" cy="17.5" r="5" fill="#FFD0B0" />
              </svg>
              <span className="text-xl font-bold">
                <span style={{ color: "#F5AEA8" }}>Tiny</span>
                <span style={{ color: "#87CEEA" }}>Care</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed opacity-65 mb-5">
              Acompañando a tu bebé, en cada latido. La tecnología más avanzada para el cuidado infantil al alcance de tu mano.
            </p>
            {/* Redes sociales */}
            <div className="flex gap-3">
              {[
                { label: "Instagram", icon: "📸" },
                { label: "Twitter/X", icon: "🐦" },
                { label: "Facebook", icon: "👍" },
                { label: "YouTube", icon: "▶️" },
              ].map((s) => (
                <button
                  key={s.label}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-sm transition-all duration-200 hover:scale-110"
                  style={{ background: "rgba(255,255,255,0.1)" }}
                >
                  {s.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {Object.entries(links).map(([section, items]) => (
              <div key={section}>
                <p className="text-xs font-bold uppercase tracking-widest mb-4 opacity-50">{section}</p>
                <ul className="flex flex-col gap-2.5">
                  {items.map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-sm opacity-65 hover:opacity-100 transition-opacity duration-200"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div className="flex-1 max-w-xs">
            <p className="text-sm font-bold mb-2">Mantente informado</p>
            <p className="text-xs opacity-60 mb-4">Recibe noticias sobre salud infantil y novedades de TinyCare.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="tu@email.com"
                className="flex-1 rounded-xl px-3 py-2 text-sm outline-none"
                style={{ background: "rgba(255,255,255,0.1)", color: "white", border: "1px solid rgba(255,255,255,0.2)" }}
              />
              <button
                className="rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 hover:opacity-90"
                style={{ background: "#E8837C", color: "white" }}
              >
                →
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-8 text-xs opacity-50"
          style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
        >
          <p>© {year} TinyCare. Todos los derechos reservados.</p>
          <p>Hecho con ❤️ para los bebés del mundo</p>
        </div>
      </div>
    </footer>
  );
}
