/* Mutter — atomaire bouwstenen
   Titelblok, Bladnummer, Maatlijn, Stempel, Annotatie, Logo, Iconen */

const Logo = ({ size = 28, color = "currentColor" }) => (
  <svg width={size * 2.6} height={size} viewBox="0 0 130 50" fill="none" aria-label="Mutter Management">
    {/* twee handen die een handdruk vormen, abstract als twee haken */}
    <path d="M8 30 L20 18 L28 26 L36 18" stroke={color} strokeWidth="2" fill="none" strokeLinecap="square" />
    <path d="M28 26 L40 14" stroke={color} strokeWidth="2" fill="none" strokeLinecap="square" />
    <text x="48" y="24" fontFamily="Zilla Slab, serif" fontWeight="600" fontSize="16" letterSpacing="0.04em" fill={color}>MUTTER</text>
    <text x="48" y="40" fontFamily="IBM Plex Mono, monospace" fontWeight="500" fontSize="8" letterSpacing="0.18em" fill={color}>MANAGEMENT</text>
  </svg>
);

const BladNr = ({ nr, naam }) => (
  <div className="bladnr">
    BLAD <strong>{nr}/07</strong> — {naam}
  </div>
);

const Titelblok = ({ proj = "MM-WEB-001", blad = "01/07", schaal = "VARIABEL", datum = "01—2026", get = "J. BERENDSEN", fixed = false }) => (
  <div className={"titelblok" + (fixed ? " titelblok-fixed" : "")}>
    <div className="tb-head">MUTTER MANAGEMENT B.V.</div>
    <div className="tb-rows">
      <div className="tb-key">PROJ.</div><div className="tb-val">{proj}</div>
      <div className="tb-key">BLAD</div><div className="tb-val">{blad}</div>
      <div className="tb-key">SCHAAL</div><div className="tb-val">{schaal}</div>
      <div className="tb-key">DATUM</div><div className="tb-val">{datum}</div>
      <div className="tb-key">GET.</div><div className="tb-val">{get}</div>
    </div>
  </div>
);

const Counter = ({ value, prefix = "", suffix = "", duration = 1400, className = "" }) => {
  const ref = React.useRef(null);
  const [display, setDisplay] = React.useState(0);
  const startedRef = React.useRef(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setDisplay(value); startedRef.current = true; return; }

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const start = performance.now();
          const tick = (now) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setDisplay(Math.round(eased * value));
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          obs.disconnect();
        }
      });
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [value, duration]);

  return (
    <span ref={ref} className={"counter " + className} aria-label={prefix + value + suffix}>
      <span aria-hidden="true">{prefix}{display}{suffix}</span>
    </span>
  );
};

const Marginalia = ({ children, style }) => (
  <aside className="marginalia" style={style}>{children}</aside>
);

const PlateOpener = ({ romein, label }) => (
  <div className="plate-opener">
    <div className="plate-meta">BLAD {romein}</div>
    <h2 className="plate-title">{label}</h2>
  </div>
);

const Maatlijn = ({ label, style }) => (
  <div className="maatlijn" style={style}>
    <span className="arrow-l"></span>
    <span className="line"></span>
    <span className="label">{label}</span>
    <span className="line"></span>
    <span className="arrow-r"></span>
  </div>
);

const Stamp = ({ children, large = false, style }) => (
  <span className={"stamp" + (large ? " stamp-large" : "")} style={style}>{children}</span>
);

/* Annotation — handgeschreven label + balpenpijl in SVG.
   props: top, left, right, bottom (CSS), arrow = {dx,dy} richtingsvector vanaf einde tekst. */
const Annotation = ({ children, style, arrow, className = "" }) => {
  const a = arrow || { dx: 60, dy: 30 };
  // pijl-pad: schets met kleine kromming
  const path = `M0 0 Q ${a.dx * 0.4} ${a.dy * 0.2} ${a.dx} ${a.dy}`;
  // pijlpunt
  const angle = Math.atan2(a.dy, a.dx);
  const ax = a.dx, ay = a.dy;
  const headLen = 9;
  const head1x = ax - headLen * Math.cos(angle - 0.5);
  const head1y = ay - headLen * Math.sin(angle - 0.5);
  const head2x = ax - headLen * Math.cos(angle + 0.5);
  const head2y = ay - headLen * Math.sin(angle + 0.5);
  return (
    <div className={"annotation " + className} style={style}>
      <span style={{ display: "inline-block", transform: "rotate(-2deg)" }}>{children}</span>
      <svg width="120" height="80" style={{ position: "absolute", left: arrow?.fromLeft ?? 80, top: arrow?.fromTop ?? 22 }}>
        <path d={path} stroke="#3A85C7" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <path d={`M${ax} ${ay} L${head1x} ${head1y} M${ax} ${ay} L${head2x} ${head2y}`} stroke="#3A85C7" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
};

/* Lijn-iconen — installation-style, 1.5px stroke, geen fill */
const IconCoin = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#1A2D4F" strokeWidth="1.5">
    <circle cx="16" cy="16" r="11" />
    <path d="M16 8v16 M11 12h7a3 3 0 010 6h-6a3 3 0 000 6h7" />
  </svg>
);
const IconGrid = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#1A2D4F" strokeWidth="1.5">
    <rect x="5" y="5" width="22" height="22" />
    <path d="M5 12h22 M5 19h22 M12 5v22 M19 5v22" />
  </svg>
);
const IconCheck = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#1A2D4F" strokeWidth="1.5">
    <rect x="5" y="5" width="22" height="22" />
    <path d="M10 17l4 4 8-10" />
  </svg>
);

Object.assign(window, { Logo, BladNr, Titelblok, Maatlijn, Stamp, Annotation, Counter, Marginalia, PlateOpener, IconCoin, IconGrid, IconCheck });
