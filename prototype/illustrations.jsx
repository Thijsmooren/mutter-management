/* Mutter — illustraties (SVG schemas, geen mensen, alleen lijnen) */

/* Isometrische lijntekening van utiliteitsgebouw met de drie pijlers
   verbonden via constructielijnen. Geometrisch, geen vulling. */
const HeroBuilding = () => (
  <svg viewBox="0 0 480 480" width="100%" height="100%" fill="none"
       stroke="#1A2D4F" strokeWidth="1" strokeLinecap="square" strokeLinejoin="miter"
       aria-label="Isometrisch schema van utiliteitsgebouw met drie pijlers">
    {/* subtle background bounding marks */}
    <g stroke="#D9D4C8" strokeWidth="0.5">
      <path d="M30 30 L30 50 M50 30 L30 30" />
      <path d="M450 30 L450 50 M430 30 L450 30" />
      <path d="M30 450 L30 430 M50 450 L30 450" />
      <path d="M450 450 L450 430 M430 450 L450 450" />
    </g>
    {/* mono labels op corners */}
    <g fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#6E8AAB" letterSpacing="1">
      <text x="38" y="42">A</text>
      <text x="438" y="42">B</text>
      <text x="38" y="446">D</text>
      <text x="438" y="446">C</text>
    </g>

    {/* Isometrische gebouw — eenvoudige doos in 30°-projectie */}
    {/* footprint */}
    <g transform="translate(110 200)" className="building-iso">
      {/* iso-projection of a 240w x 120d x 160h building */}
      {/* Top face */}
      <path d="M0 80 L120 20 L240 80 L120 140 Z" />
      {/* Front face (left) */}
      <path d="M0 80 L0 200 L120 260 L120 140 Z" />
      {/* Side face (right) */}
      <path d="M120 140 L120 260 L240 200 L240 80 Z" />
      {/* floor lines on left face */}
      <path d="M0 120 L120 180 M0 160 L120 220" stroke="#D9D4C8" strokeWidth="0.5" />
      {/* floor lines on right face */}
      <path d="M120 180 L240 120 M120 220 L240 160" stroke="#D9D4C8" strokeWidth="0.5" />
      {/* windows — small grid on left face */}
      <g stroke="#1A2D4F" strokeWidth="0.75">
        <rect x="14" y="100" width="14" height="10" transform="skewY(26.57)" />
        <rect x="38" y="100" width="14" height="10" transform="skewY(26.57)" />
        <rect x="62" y="100" width="14" height="10" transform="skewY(26.57)" />
        <rect x="86" y="100" width="14" height="10" transform="skewY(26.57)" />
      </g>
      {/* roof installation marker */}
      <circle cx="120" cy="80" r="4" fill="#3A85C7" stroke="none" />
      <path d="M120 80 L120 30" stroke="#3A85C7" strokeWidth="1" strokeDasharray="2 2" />
    </g>

    {/* Drie pijler-vakken rondom met constructielijnen */}
    {/* Top: PIJLER 01 — Financiën */}
    <g className="pijler-box" style={{ "--i": 0 }}>
      <rect x="180" y="60" width="120" height="48" />
      <text x="190" y="78" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#6E8AAB" letterSpacing="1.5">PIJLER 01</text>
      <text x="190" y="98" fontFamily="Zilla Slab, serif" fontSize="14" fontWeight="600" fill="#1A2D4F">Financiën</text>
      {/* dashed connector to building */}
      <path d="M240 108 L240 220" stroke="#3A85C7" strokeWidth="0.75" strokeDasharray="3 3" />
    </g>

    {/* Bottom-left: PIJLER 02 — Planning */}
    <g className="pijler-box" style={{ "--i": 1 }}>
      <rect x="40" y="370" width="120" height="48" />
      <text x="50" y="388" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#6E8AAB" letterSpacing="1.5">PIJLER 02</text>
      <text x="50" y="408" fontFamily="Zilla Slab, serif" fontSize="14" fontWeight="600" fill="#1A2D4F">Planning</text>
      <path d="M160 394 L210 360" stroke="#3A85C7" strokeWidth="0.75" strokeDasharray="3 3" />
    </g>

    {/* Bottom-right: PIJLER 03 — Kwaliteit */}
    <g className="pijler-box" style={{ "--i": 2 }}>
      <rect x="320" y="370" width="120" height="48" />
      <text x="330" y="388" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#6E8AAB" letterSpacing="1.5">PIJLER 03</text>
      <text x="330" y="408" fontFamily="Zilla Slab, serif" fontSize="14" fontWeight="600" fill="#1A2D4F">Kwaliteit</text>
      <path d="M320 394 L270 360" stroke="#3A85C7" strokeWidth="0.75" strokeDasharray="3 3" />
    </g>

    {/* Maatlijn boven het gebouw */}
    <g stroke="#6E8AAB" strokeWidth="0.5">
      <path d="M110 180 L350 180" />
      <path d="M110 175 L110 185 M350 175 L350 185" />
    </g>
    <text x="220" y="172" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#6E8AAB" letterSpacing="1.5">2.400</text>
  </svg>
);

/* Pijler-schema verbindingslijnen — getrokken op scroll */
const PijlerConnect = () => (
  <svg className="pijlers-connect" preserveAspectRatio="none" viewBox="0 0 1200 100" aria-hidden="true">
    {/* horizontale verbinder tussen drie kaarten */}
    <line className="draw-line" data-len="700" x1="200" y1="50" x2="600" y2="50" stroke="#3A85C7" strokeWidth="1.2" strokeDasharray="6 4" style={{"--len": "700"}} />
    <line className="draw-line" data-len="700" x1="600" y1="50" x2="1000" y2="50" stroke="#3A85C7" strokeWidth="1.2" strokeDasharray="6 4" style={{"--len": "700"}} />
    {/* kleine knopen */}
    <circle cx="200" cy="50" r="4" fill="#F4F1EA" stroke="#3A85C7" strokeWidth="1.2" />
    <circle cx="600" cy="50" r="4" fill="#F4F1EA" stroke="#3A85C7" strokeWidth="1.2" />
    <circle cx="1000" cy="50" r="4" fill="#F4F1EA" stroke="#3A85C7" strokeWidth="1.2" />
  </svg>
);

/* Plattegrond — drie provincies als gestileerde lijntekening */
const ProvincieKaart = () => (
  <svg viewBox="0 0 400 400" fill="none" stroke="#1A2D4F" strokeWidth="1" aria-label="Werkgebied: Noord-Holland, Zuid-Holland, Utrecht">
    {/* registration marks */}
    <g stroke="#D9D4C8" strokeWidth="0.5">
      <path d="M10 10 L10 20 M20 10 L10 10" />
      <path d="M390 10 L390 20 M380 10 L390 10" />
      <path d="M10 390 L10 380 M20 390 L10 390" />
      <path d="M390 390 L390 380 M380 390 L390 390" />
    </g>
    {/* sterk geabstraheerde provincie-vormen */}
    {/* Noord-Holland */}
    <path d="M120 50 L160 40 L200 60 L210 110 L195 160 L175 200 L170 230 L150 250 L120 240 L95 200 L100 150 L110 100 Z" stroke="#1A2D4F" strokeWidth="1" />
    {/* Zuid-Holland */}
    <path d="M70 230 L120 240 L150 250 L170 230 L185 270 L175 310 L150 340 L100 345 L70 320 L55 280 Z" />
    {/* Utrecht */}
    <path d="M195 220 L240 230 L260 250 L255 285 L230 305 L195 295 L185 270 L185 240 Z" />

    {/* steden als ringetjes met mono-labels */}
    <g fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#1A2D4F" letterSpacing="1">
      {/* Amsterdam */}
      <circle cx="155" cy="140" r="5" fill="#3A85C7" stroke="#1A2D4F" strokeWidth="1" />
      <circle cx="155" cy="140" r="11" stroke="#3A85C7" strokeWidth="0.6" fill="none" />
      <text x="170" y="138">AMSTERDAM</text>
      <text x="170" y="150" fontSize="8" fill="#6E8AAB">— BASIS</text>
      {/* Den Haag */}
      <circle cx="100" cy="290" r="3.5" fill="#F4F1EA" stroke="#1A2D4F" strokeWidth="1" />
      <text x="110" y="294">DEN HAAG</text>
      {/* Rotterdam */}
      <circle cx="120" cy="320" r="3.5" fill="#F4F1EA" stroke="#1A2D4F" strokeWidth="1" />
      <text x="128" y="324">ROTTERDAM</text>
      {/* Utrecht stad */}
      <circle cx="220" cy="265" r="3.5" fill="#F4F1EA" stroke="#1A2D4F" strokeWidth="1" />
      <text x="228" y="269">UTRECHT</text>
      {/* Haarlem */}
      <circle cx="135" cy="170" r="2.5" fill="#F4F1EA" stroke="#1A2D4F" strokeWidth="0.8" />
      <text x="143" y="174">HAARLEM</text>
    </g>

    {/* maatlijn onderkant */}
    <g stroke="#6E8AAB" strokeWidth="0.5">
      <path d="M55 365 L260 365" />
      <path d="M55 360 L55 370 M260 360 L260 370" />
    </g>
    <text x="120" y="358" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#6E8AAB" letterSpacing="1.5">3 PROVINCIES — 17.000 KM²</text>

    {/* compass */}
    <g transform="translate(340 60)" stroke="#1A2D4F" strokeWidth="0.8">
      <circle cx="0" cy="0" r="14" />
      <path d="M0 -14 L0 14 M-14 0 L14 0" />
      <path d="M0 -14 L-3 -3 L3 -3 Z" fill="#1A2D4F" />
      <text x="-3" y="-18" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#1A2D4F">N</text>
    </g>
  </svg>
);

Object.assign(window, { HeroBuilding, PijlerConnect, ProvincieKaart });
