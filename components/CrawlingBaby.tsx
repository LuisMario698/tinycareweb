"use client";

export default function CrawlingBaby() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        bottom: "18px",
        left: 0,
        animation: "baby-crawl-move 11s linear infinite",
        willChange: "transform",
        zIndex: 10,
      }}
    >
      <svg
        viewBox="0 0 200 130"
        width="190"
        height="124"
        xmlns="http://www.w3.org/2000/svg"
        style={{ animation: "baby-body-bob 0.7s ease-in-out infinite", display: "block" }}
      >
        {/* Sombra suave en el suelo */}
        <ellipse cx="100" cy="126" rx="55" ry="6" fill="rgba(74,138,181,0.13)" />

        {/* ── BRAZO TRASERO (izquierdo, detrás del cuerpo) ── */}
        <g style={{ animation: "crawl-backward 0.7s ease-in-out infinite", transformBox: "fill-box" as "fill-box", transformOrigin: "top center" }}>
          <rect x="67" y="60" width="14" height="38" rx="7" fill="#FBBF9A" />
          <circle cx="74" cy="101" r="9.5" fill="#FBBF9A" />
          {/* deditos */}
          <circle cx="68" cy="108" r="3.5" fill="#FCA978" />
          <circle cx="74" cy="110" r="3.5" fill="#FCA978" />
          <circle cx="80" cy="108" r="3.5" fill="#FCA978" />
        </g>

        {/* ── PIERNA TRASERA (izquierda) ── */}
        <g style={{ animation: "crawl-forward 0.7s ease-in-out infinite", transformBox: "fill-box" as "fill-box", transformOrigin: "top center" }}>
          <rect x="58" y="82" width="14" height="34" rx="7" fill="#FBBF9A" />
          <ellipse cx="65" cy="119" rx="12.5" ry="8" fill="#FBBF9A" />
          {/* calcetín */}
          <ellipse cx="65" cy="114" rx="9" ry="4" fill="white" opacity={0.65} />
        </g>

        {/* ── CUERPO (mameluco azul) ── */}
        <ellipse cx="96" cy="74" rx="46" ry="23" fill="#87CEEA" />
        {/* área del pañal */}
        <ellipse cx="64" cy="83" rx="23" ry="17" fill="white" />
        {/* cuello / pecho del mameluco */}
        <ellipse cx="131" cy="67" rx="16" ry="12" fill="#87CEEA" />
        {/* botón del mameluco */}
        <circle cx="88" cy="72" r="3.5" fill="white" opacity={0.7} />
        <circle cx="76" cy="74" r="3.5" fill="white" opacity={0.7} />
        {/* logo en el mameluco */}
        <text x="95" y="78" fontSize="10" fill="white" opacity={0.55} fontFamily="sans-serif" textAnchor="middle">♥</text>

        {/* ── CABEZA ── */}
        <circle cx="140" cy="43" r="28" fill="#FFD0B0" />
        {/* oreja */}
        <circle cx="114" cy="45" r="11" fill="#FFC09A" />
        <circle cx="114" cy="45" r="6.5" fill="#FFB088" />
        {/* cabello – mechones */}
        <path d="M 126 18 Q 138 8  150 15" stroke="#C88A60" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M 133 13 Q 140 6  147 12" stroke="#C88A60" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M 120 22 Q 127 14  135 21" stroke="#C88A60" strokeWidth="3.5" fill="none" strokeLinecap="round" />

        {/* ojo blanco */}
        <ellipse cx="149" cy="38" rx="6.5" ry="7" fill="white" />
        {/* iris */}
        <circle cx="150.5" cy="39" r="4.5" fill="#4A8AB5" />
        {/* pupila */}
        <circle cx="151.5" cy="38" r="2.2" fill="#1a3a5c" />
        {/* brillo */}
        <circle cx="153"   cy="36.5" r="1.4" fill="white" />
        {/* pestaña superior */}
        <path d="M 143 35 Q 149 31 156 35" stroke="#7a5534" strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* nariz */}
        <circle cx="153" cy="46" r="2.8" fill="#FFBA90" />

        {/* mejilla */}
        <ellipse cx="157" cy="51" rx="9" ry="5.5" fill="#FF9A88" opacity={0.38} />

        {/* sonrisa */}
        <path d="M 140 52 Q 147 61 155 53" stroke="#C06050" strokeWidth="2.8" fill="none" strokeLinecap="round" />

        {/* ── BRAZO DELANTERO (derecho, frente del cuerpo) ── */}
        <g style={{ animation: "crawl-forward 0.7s ease-in-out infinite", transformBox: "fill-box" as "fill-box", transformOrigin: "top center" }}>
          <rect x="126" y="62" width="14" height="38" rx="7" fill="#FFD0B0" />
          <circle cx="133" cy="103" r="9.5" fill="#FFD0B0" />
          {/* deditos */}
          <circle cx="127" cy="110" r="3.5" fill="#FFBC94" />
          <circle cx="133" cy="112" r="3.5" fill="#FFBC94" />
          <circle cx="139" cy="110" r="3.5" fill="#FFBC94" />
        </g>

        {/* ── PIERNA DELANTERA (derecha) ── */}
        <g style={{ animation: "crawl-backward 0.7s ease-in-out infinite", transformBox: "fill-box" as "fill-box", transformOrigin: "top center" }}>
          <rect x="110" y="82" width="14" height="34" rx="7" fill="#FFD0B0" />
          <ellipse cx="117" cy="119" rx="12.5" ry="8" fill="#FFD0B0" />
          {/* calcetín */}
          <ellipse cx="117" cy="114" rx="9" ry="4" fill="white" opacity={0.65} />
        </g>
      </svg>
    </div>
  );
}
