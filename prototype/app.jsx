/* Mutter — App + cursor + tweaks */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "showGrid": true,
  "showAnnotations": true,
  "showStamp": true,
  "crosshair": true
}/*EDITMODE-END*/;

const App = () => {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Custom cursor
  const cursorRef = React.useRef(null);
  React.useEffect(() => {
    if (!t.crosshair) {
      document.body.classList.remove("crosshair");
      document.body.classList.remove("crosshair-active");
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduce || !fine) return;

    document.body.classList.add("crosshair");
    const el = cursorRef.current;
    if (!el) return;
    let x = 0, y = 0, raf = 0;
    const activate = () => {
      el.classList.add("cursor-visible");
      document.body.classList.add("crosshair-active");
    };
    const deactivate = () => {
      el.classList.remove("cursor-visible");
      document.body.classList.remove("crosshair-active");
    };
    const onMove = (e) => {
      x = e.clientX; y = e.clientY;
      if (!raf) raf = requestAnimationFrame(() => {
        el.style.transform = `translate(${x}px, ${y}px)`;
        raf = 0;
      });
      activate();
    };
    const onOver = (e) => {
      const link = e.target.closest("a, button, input, textarea, [role='button'], .pijler, .gantt-cell");
      el.classList.toggle("cursor-pointer", !!link);
    };
    const onLeave = () => deactivate();
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);
    return () => {
      document.body.classList.remove("crosshair");
      document.body.classList.remove("crosshair-active");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, [t.crosshair]);

  // Grid toggle
  React.useEffect(() => {
    document.body.classList.toggle("no-grid", !t.showGrid);
  }, [t.showGrid]);

  // Annotation visibility
  React.useEffect(() => {
    document.body.classList.toggle("hide-annotations", !t.showAnnotations);
  }, [t.showAnnotations]);

  // Scroll-in observers (fade-up + draw-line)
  React.useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); });
    }, { threshold: 0.15 });
    document.querySelectorAll(".fade-up, .draw-line, .tussenblad, .pijler-annotation").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="page">
      <Header />
      <main id="main">
        <Hero />
        <div className="section-divider"></div>
        <Inhoudsopgave />
        <Tussenblad romein="I" label="Wie tekent." />
        <Profiel />
        <Tussenblad romein="II" label="Wat ik bewaak." />
        <Diensten />
        <Tussenblad romein="III" label="Hoe het loopt." />
        <Werkwijze />
        <Tussenblad romein="IV" label="Voor wie." />
        <Sectoren />
        {t.showStamp && (
          <div style={{ position: "relative", maxWidth: 1280, margin: "0 auto", padding: "0 64px", height: 0 }}>
            <div style={{ position: "absolute", right: 80, top: -40, zIndex: 6 }}>
              <Stamp large>LIVE 2026</Stamp>
            </div>
          </div>
        )}
        <Tussenblad romein="V" label="De eerste stap." />
        <Contact />
      </main>
      <Footer />

      <Bladteller />

      {t.crosshair && <div ref={cursorRef} className="cursor-cross"><span className="ring"></span></div>}

      <TweaksPanel title="Tweaks">
        <TweakSection label="Werktekening">
          <TweakToggle label="Blauwdruk-raster" value={t.showGrid} onChange={(v) => setTweak("showGrid", v)} />
          <TweakToggle label="Handgeschreven annotaties" value={t.showAnnotations} onChange={(v) => setTweak("showAnnotations", v)} />
          <TweakToggle label="Revisie-stempel" value={t.showStamp} onChange={(v) => setTweak("showStamp", v)} />
          <TweakToggle label="Cross-hair cursor" value={t.crosshair} onChange={(v) => setTweak("crosshair", v)} />
        </TweakSection>
      </TweaksPanel>
    </div>
  );
};

// Easter egg console
console.log(`%c
  ╔══════════════════════════════════════╗
  ║   MUTTER MANAGEMENT B.V.             ║
  ║   ─────────────────────────────────  ║
  ║   Goed dat je hier kijkt.            ║
  ║   Bel maar: 06 23 45 67 89           ║
  ╚══════════════════════════════════════╝
`, "font-family: monospace; color: #1A2D4F;");

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
