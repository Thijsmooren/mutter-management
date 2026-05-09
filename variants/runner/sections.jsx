/* Mutter — alle pagina-secties */

const Header = () => {
  const [active, setActive] = React.useState("00");
  React.useEffect(() => {
    const sections = ["00","01","02","03","04","05"].map(id => document.getElementById("blad-" + id));
    const handler = () => {
      const y = window.scrollY + 120;
      let cur = "00";
      sections.forEach((s, i) => { if (s && s.offsetTop <= y) cur = ["00","01","02","03","04","05"][i]; });
      setActive(cur);
    };
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, []);
  const items = [
    ["01","PROFIEL"],["02","DIENSTEN"],["03","WERKWIJZE"],["04","SECTOREN"],["05","CONTACT"],
  ];
  return (
    <header className="site-header">
      <div className="inner">
        <div className="brand">
          <Logo size={22} color="#1A2D4F" />
        </div>
        <nav className="nav">
          {items.map(([n, label]) => (
            <a key={n} href={"#blad-" + n} className={active === n ? "active" : ""}>
              <span className="num">{n}</span>{label}
            </a>
          ))}
        </nav>
        <div className="right">
          <span className="tel">+31 6 23 45 67 89</span>
          <a href="#blad-05" className="btn btn-primary">Plan gesprek <span className="arrow">→</span></a>
        </div>
      </div>
    </header>
  );
};

const splitChars = (text, baseIdx) => {
  let i = baseIdx;
  return Array.from(text).map((c) => {
    const ci = i++;
    return <span key={ci} className="char-rv" style={{ "--ci": ci }}>{c === " " ? " " : c}</span>;
  });
};

const Hero = () => (
  <section id="blad-00" className="hero sheet-full">
    <BladNr nr="00" naam="TITELBLAD" />
    <div className="hero-grid">
      <div>
        <h1 className="hero-h1">
          <span className="line">{splitChars("Projectmanagement", 0)}</span>
          <span className="line">{splitChars("voor installaties die", 17)}</span>
          <span className="line">
            {splitChars("niet ", 38)}
            <em className="slot">{splitChars("mogen falen.", 43)}</em>
          </span>
        </h1>
        <p className="lead">
          Ik bewaak drie dingen: financiën, planning en kwaliteit. Veertien jaar binnen
          de installatietechniek — van leerlingmonteur tot projectleider — en sinds 2026
          onder eigen vlag. Praktisch, no nonsense, met oog voor de mens.
        </p>
        <div className="hero-ctas">
          <a href="#blad-05" className="btn btn-primary">Plan kennismaking <span className="arrow">→</span></a>
          <a href="#blad-03" className="btn">Bekijk werkwijze <span className="arrow">→</span></a>
        </div>

        <div className="hero-stats" style={{ marginTop: 64, maxWidth: 560 }}>
          <Maatlijn label={<><Counter prefix="€" value={30} suffix="M+" /> AAN PROJECTEN BEGELEID</>} />
          <Maatlijn label={<><Counter value={14} /> JAAR IN DE INSTALLATIETECHNIEK</>} style={{ marginTop: 20 }} />
        </div>
      </div>

      <div className="hero-illu">
        <HeroBuilding />
        <Annotation
          style={{ top: "8%", right: "-8%" }}
          arrow={{ dx: -50, dy: 30, fromLeft: -20, fromTop: 28 }}>
          hier draait alles om →
        </Annotation>
      </div>
    </div>

    <Titelblok fixed proj="MM-WEB-001" blad="00/07" />

    <div className="scroll-indicator">
      <span>↓ 1.080</span>
      <div className="vline"></div>
    </div>
  </section>
);

const Bladteller = () => {
  const ids = ["00", "005", "01", "02", "03", "04", "05"];
  const labels = { "00": "00", "005": "0.5", "01": "01", "02": "02", "03": "03", "04": "04", "05": "05" };
  const [current, setCurrent] = React.useState("00");
  const [onDark, setOnDark] = React.useState(false);

  React.useEffect(() => {
    const handler = () => {
      const elements = ids.map(id => document.getElementById("blad-" + id));
      const y = window.scrollY + window.innerHeight * 0.4;
      let cur = "00";
      elements.forEach((el, i) => { if (el && el.offsetTop <= y) cur = ids[i]; });
      setCurrent(cur);

      const contact = document.getElementById("blad-05");
      if (contact) {
        const rect = contact.getBoundingClientRect();
        const probeY = window.innerHeight - 64;
        setOnDark(rect.top <= probeY && rect.bottom >= probeY);
      }
    };
    window.addEventListener("scroll", handler, { passive: true });
    window.addEventListener("resize", handler, { passive: true });
    handler();
    return () => {
      window.removeEventListener("scroll", handler);
      window.removeEventListener("resize", handler);
    };
  }, []);

  const total = ids.length.toString().padStart(2, "0");
  return (
    <div className={"bladteller" + (onDark ? " bladteller-dark" : "")} aria-hidden="true">
      <span className="bladteller-label">BLAD</span>
      <span className="bladteller-current">{labels[current]}</span>
      <span className="bladteller-sep">/</span>
      <span className="bladteller-total">{total}</span>
    </div>
  );
};

const Tussenblad = ({ romein, label, sub }) => (
  <section className="tussenblad" aria-hidden="true">
    <div className="tussenblad-inner">
      <h2 className="tussenblad-title">{label}</h2>
      {sub && <div className="tussenblad-sub">{sub}</div>}
    </div>
    <div className="tussenblad-foot">
      <span className="tussenblad-num">BLAD {romein}</span>
      <span className="tussenblad-rule" aria-hidden="true"></span>
      <span className="tussenblad-arrow">→</span>
    </div>
  </section>
);

const Inhoudsopgave = () => {
  const items = [
    { nr: "00",   name: "TITELBLAD",              hint: "Wat ik doe.",                page: "01", target: "blad-00" },
    { nr: "0.5",  name: "INHOUDSOPGAVE",          hint: "Dit blad — overzicht.",      page: "02", target: "blad-005" },
    { nr: "01",   name: "PROFIEL",                hint: "Wie tekent.",                page: "03", target: "blad-01" },
    { nr: "02",   name: "DE DRIE PIJLERS",        hint: "Wat ik bewaak.",             page: "04", target: "blad-02" },
    { nr: "03",   name: "HET PROCES",             hint: "Vijf fases, één dossier.",   page: "05", target: "blad-03" },
    { nr: "04",   name: "WERKGEBIED & DOELGROEP", hint: "Drie provincies.",           page: "06", target: "blad-04" },
    { nr: "05",   name: "OPNAME",                 hint: "Plan een gesprek.",          page: "07", target: "blad-05" },
  ];

  return (
    <section id="blad-005" className="sheet inhoudsopgave">
      <BladNr nr="0.5" naam="INHOUDSOPGAVE" />

      <div className="ihd-head">
        <div className="mono-sm">DOSSIER MM-2026 — REV. A</div>
        <h2 className="ihd-title">
          Inhouds<em className="slot">opgave</em>.
        </h2>
        <p className="lead ihd-lede">
          Zeven bladen. Eén doorlopend dossier — van titelblad tot oplevering.
          Klik een blad om er direct naartoe te springen.
        </p>
      </div>

      <ol className="ihd-list">
        {items.map((it) => (
          <li key={it.nr} className="ihd-row">
            <a href={"#" + it.target} className="ihd-link">
              <span className="ihd-num">BLAD {it.nr}</span>
              <span className="ihd-name">
                <span className="ihd-name-main">{it.name}</span>
                <span className="ihd-name-sub">{it.hint}</span>
              </span>
              <span className="ihd-leaders" aria-hidden="true"></span>
              <span className="ihd-page">p. {it.page}</span>
            </a>
          </li>
        ))}
      </ol>

      <div className="ihd-foot">
        <Maatlijn label="ZEVEN BLADEN — ÉÉN DOORLOPEND DOSSIER" />
      </div>
    </section>
  );
};

const Profiel = () => (
  <section id="blad-01" className="sheet">
    <BladNr nr="01" naam="PROFIEL" />
    <Marginalia style={{ top: "var(--gap-5)", right: "var(--side-padding)" }}>
      ← VAN LEERLING TOT PROJECTLEIDER · 14 JAAR
    </Marginalia>
    <PlateOpener romein="I" label="Profiel" />
    <div className="profiel-grid">
      <div>
        <div className="portrait-frame">
          <div className="placeholder">
            FIG. 01<br/>
            PORTRET J. BERENDSEN<br/>
            Z/W · OP LOCATIE
          </div>
        </div>
        <div className="portrait-meta">
          JAN BERENDSEN &nbsp;·&nbsp; <strong>GEB. 1990</strong> &nbsp;·&nbsp; AMSTERDAM
        </div>
      </div>

      <div className="profiel-content">
        <div className="mono-sm" style={{ marginBottom: 16 }}>WIE TEKENT?</div>
        <h2>
          Veertien jaar in de techniek.<br/>
          <em className="slot">Eén richting:</em> projecten die kloppen.
        </h2>
        <p className="lead" style={{ marginTop: 32 }}>
          In 2010 ben ik de installatietechniek ingerold — als leerlingmonteur. Daarna
          monteur, technisch tekenaar, werkvoorbereider, assistent projectleider, en
          sinds 2018 projectleider. Alle treden van de ladder aangetikt.
        </p>
        <p className="body" style={{ marginTop: 24, color: "#1A2D4F" }}>
          Mijn ervaring zit in nieuwbouw, complete renovatie, modificatie en
          verduurzaming — vooral in de utiliteit. Wat ik aan tafel breng is een koel
          hoofd: ik laat me niet gek maken, geef het goede voorbeeld en houd het team
          gemotiveerd. Een project is mijn project, en mijn naam staat eraan vast.
        </p>

        <div className="hand" style={{ marginTop: 32, transform: "rotate(-1.5deg)", display: "inline-block" }}>
          "Praktisch, no nonsense — maar altijd oog voor de mens."
        </div>

        <div className="timeline">
          <div className="timeline-item">
            <div className="year">SINDS 2010</div>
            <h4>Installatietechniek</h4>
            <p>Van leerlingmonteur tot werkvoorbereider en assistent projectleider.</p>
          </div>
          <div className="timeline-item">
            <div className="year">2018</div>
            <h4>Projectleider</h4>
            <p>Volledige aansturing utilitaire installatieprojecten — €10K tot €5M.</p>
          </div>
          <div className="timeline-item">
            <div className="year">2026</div>
            <h4>Mutter Management B.V.</h4>
            <p>Eigen onderneming. Onafhankelijk projectmanagement op weektarief.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Diensten = () => {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); });
    }, { threshold: 0.3 });
    ref.current?.querySelectorAll(".draw-line, .fade-up").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="blad-02" className="sheet diensten" ref={ref}>
      <BladNr nr="02" naam="DE DRIE PIJLERS" />
      <Marginalia style={{ top: "var(--gap-5)", right: "var(--side-padding)" }}>
        ← NIET MEER, NIET MINDER
      </Marginalia>
      <PlateOpener romein="II" label="Diensten" />

      <div className="diensten-head">
        <h2>
          Drie dingen die ik bewaak.<br/>
          <em className="slot">Niet meer, niet minder.</em>
        </h2>
        <p className="intro lead">
          Op een installatieproject draait alles om de balans tussen geld, tijd en
          kwaliteit. Verzaakt één van de drie, valt het hele schema om.
          Ik houd ze alledrie strak — dat is het hele werk.
        </p>
      </div>

      <div className="pijlers">
        <PijlerConnect />
        <Annotation
          className="pijler-annotation"
          style={{ top: "-44px", left: "calc(50% - 60px)" }}
          arrow={{ dx: 30, dy: 38, fromLeft: 80, fromTop: 28 }}>
          hier draait alles om →
        </Annotation>

        <div className="pijler fade-up" style={{ "--i": 0 }}>
          <div className="pijler-icon"><IconCoin /></div>
          <div className="pijler-num">PIJLER 01</div>
          <h3>Financiën</h3>
          <p className="pijler-body">
            Maandelijkse prognoses, scherpe sturing op meer- en minderwerk, en transparant
            inzicht voor opdrachtgever en uitvoerder. Geen verrassingen aan het eind.
          </p>
          <ul className="pijler-list">
            <li>Maandelijkse financiële rapportage</li>
            <li>Prognose & afwijkingsanalyse</li>
            <li>Stuurinformatie meer-/minderwerk</li>
          </ul>
        </div>

        <div className="pijler fade-up" style={{ "--i": 1 }}>
          <div className="pijler-icon"><IconGrid /></div>
          <div className="pijler-num">PIJLER 02</div>
          <h3>Planning</h3>
          <p className="pijler-body">
            Een planning is geen wens — het is een afspraak. Ik bewaak hem dagelijks,
            stuur tijdig bij en houd alle ketenpartijen op de juiste lijn.
          </p>
          <ul className="pijler-list">
            <li>Detail- en hoofdplanning</li>
            <li>Werkvoorbereiding & inkoopritme</li>
            <li>Wekelijkse voortgangsrapportage</li>
          </ul>
        </div>

        <div className="pijler fade-up" style={{ "--i": 2 }}>
          <div className="pijler-icon"><IconCheck /></div>
          <div className="pijler-num">PIJLER 03</div>
          <h3>Kwaliteit</h3>
          <p className="pijler-body">
            Wat opgeleverd wordt, klopt. Met een nuchtere kwaliteitsblik op werk én
            dossier — opname, keuringen, revisie en een schoon overdrachtsdocument.
          </p>
          <ul className="pijler-list">
            <li>Opname & oplevercontrole</li>
            <li>Keuringen & revisie-dossier</li>
            <li>Nazorg & evaluatie</li>
          </ul>
        </div>
      </div>

      <div className="project-result">
        <div className="box">
          <div className="label">RESULTAAT</div>
          <div className="name">Project dat klopt</div>
        </div>
      </div>

      <div className="span-dim">
        <Maatlijn label="HET HELE PROJECT" />
      </div>
    </section>
  );
};

const Werkwijze = () => (
  <section id="blad-03" className="sheet werkwijze">
    <BladNr nr="03" naam="HET PROCES" />
    <Marginalia style={{ top: "var(--gap-5)", right: "var(--side-padding)" }}>
      ← ÉÉN DOORLOPEND DOSSIER
    </Marginalia>
    <PlateOpener romein="III" label="Werkwijze" />

    <div style={{ display: "flex", justifyContent: "space-between", gap: 48, flexWrap: "wrap" }}>
      <h2 style={{ maxWidth: "16ch" }}>
        Vijf fases.<br/>
        <em className="slot">Eén dossier.</em>
      </h2>
      <p className="lead" style={{ maxWidth: "42ch", color: "#6E8AAB" }}>
        Van eerste kennismaking tot nazorg. Iedere fase heeft zijn eigen deliverables —
        en aan het eind van de rit ligt er één compleet projectdossier.
      </p>
    </div>

    <div className="gantt">
      {[
        { num:"01", title:"Intake", week:"WEEK 0", desc:"Kennismaking, scope-check, eerste risico-inventarisatie. Geen factuur tot we het eens zijn.", deliverables:["Scopedocument","Risico-overzicht"], bar:"bar-1" },
        { num:"02", title:"Voorbereiding", week:"WEEK 1–4", desc:"Planning, financieel raamwerk, contractuele lijntjes en inkoopritme. Het skelet van het project.", deliverables:["Hoofdplanning","Begroting","Inkoopplan"], bar:"bar-2" },
        { num:"03", title:"Realisatie", week:"WEEK 5—N", desc:"Uitvoeringsmanagement op de bouw. Wekelijkse rapportage, dagelijkse aansturing, geen ruis.", deliverables:["Wkly. report","Mtnly. forecast","Werkbon-controle"], bar:"bar-3" },
        { num:"04", title:"Oplevering", week:"WEEK N", desc:"Eindcontrole, restpunten, keuringen, overdracht. Het dossier wordt sluitend gemaakt.", deliverables:["Opnamerapport","Revisiedossier","PV oplevering"], bar:"bar-4" },
        { num:"05", title:"Nazorg", week:"WEEK N+1 → +12", desc:"Servicebegeleiding, evaluatie en eventuele restpunten. Pas dan is het project echt af.", deliverables:["Evaluatieverslag","Servicelog","Eindrapportage"], bar:"bar-5" },
      ].map(f => (
        <div className="gantt-cell" key={f.num}>
          <div className="num">FASE {f.num}</div>
          <h4>{f.title}</h4>
          <div className="week">{f.week}</div>
          <div className={"gantt-bar " + f.bar}></div>
          <p className="desc">{f.desc}</p>
          <ul className="deliverables">
            {f.deliverables.map(d => <li key={d}>— {d}</li>)}
          </ul>
        </div>
      ))}
    </div>

    <div className="gantt-axis">
      <span>0</span><span>+ 1 WK</span><span>+ 5 WK</span><span>EINDE</span><span>+ 12 WK</span>
    </div>
  </section>
);

const Sectoren = () => (
  <section id="blad-04" className="sheet">
    <BladNr nr="04" naam="WERKGEBIED & DOELGROEP" />
    <Marginalia style={{ top: "var(--gap-5)", right: "var(--side-padding)" }}>
      ← 3 PROVINCIES · 7 OPDRACHTGEVERS
    </Marginalia>
    <PlateOpener romein="IV" label="Sectoren" />

    <div style={{ marginBottom: 64 }}>
      <h2 style={{ maxWidth: "20ch" }}>
        Drie provincies. <em className="slot">Zeven typen opdrachtgever.</em>
      </h2>
    </div>

    <div className="sectoren-grid">
      <div>
        <div className="kaart-frame">
          <div className="label">FIG. 02 — WERKGEBIED</div>
          <ProvincieKaart />
          <div className="kaart-legend">
            <div className="key"><span className="dot"></span>Basis</div>
            <div className="key"><span className="dot s"></span>Werkgebied</div>
            <div className="key"><span className="dot s" style={{borderStyle:"dashed"}}></span>In overleg</div>
          </div>
        </div>
        <p className="caption" style={{ marginTop: 16 }}>
          Standaard werkgebied: Noord-Holland, Zuid-Holland, Utrecht.
          Afwijkende provincies in overleg.
        </p>
      </div>

      <div>
        <div className="mono-sm" style={{ marginBottom: 16 }}>LEGENDA — DOELGROEP</div>
        <ul className="legend-list">
          <li><span className="swatch"></span><span>Installateurs</span><span className="role">Management</span></li>
          <li><span className="swatch alt"></span><span>Vastgoedbeheerders</span><span className="role">Directievoerend</span></li>
          <li><span className="swatch"></span><span>Gemeenten / Provincies</span><span className="role">Management</span></li>
          <li><span className="swatch alt"></span><span>Zorginstellingen</span><span className="role">Directievoerend</span></li>
          <li><span className="swatch alt"></span><span>Onderwijsinstellingen</span><span className="role">Directievoerend</span></li>
          <li><span className="swatch"></span><span>Aannemers utiliteit</span><span className="role">Management</span></li>
          <li><span className="swatch"></span><span>Aannemers infra</span><span className="role">Management</span></li>
        </ul>

        <div style={{ marginTop: 40, padding: "20px 24px", border: "1px solid #1A2D4F", display: "flex", gap: 32, flexWrap: "wrap", alignItems: "center" }}>
          <div>
            <div className="mono-sm">PROJECTOMVANG</div>
            <div style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 18, marginTop: 6, letterSpacing: "0.05em" }}>€10K — €5M</div>
          </div>
          <div>
            <div className="mono-sm">FACTURATIE</div>
            <div style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 18, marginTop: 6, letterSpacing: "0.05em" }}>WEEKTARIEF · ALL-IN</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Contact = () => {
  const [status, setStatus] = React.useState("idle");

  const onSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return;
    setStatus("submitting");
    setTimeout(() => {
      setStatus("success");
      form.reset();
    }, 600);
  };

  return (
  <section id="blad-05" className="contact-block sheet-full">
    <BladNr nr="05" naam="OPNAME" />
    <div className="sheet-inner">
      <PlateOpener romein="V" label="Opname" />
      <div>
        <div className="contact-grid">
          <div className="contact-quote">
            <em>
              "Vertrouwen, verantwoordelijkheid en vrijheid — meer heb ik niet nodig om
              een project te laten kloppen."
            </em>
            <div className="contact-sig">— Jan Berendsen</div>
          </div>

          {status === "success" ? (
            <div className="form-success" role="status" aria-live="polite">
              <div className="success-mark" aria-hidden="true">✓</div>
              <div className="success-title">Verzonden.</div>
              <p className="success-text">Ik bel u binnen één werkdag terug — meestal sneller.</p>
              <button type="button" className="btn" onClick={() => setStatus("idle")}>
                Nog een opname <span className="arrow">→</span>
              </button>
            </div>
          ) : (
            <form className="opname-form" onSubmit={onSubmit} noValidate>
              <div className="honeypot-wrap" aria-hidden="true">
                <label>Laat dit veld leeg <input type="text" name="website" tabIndex="-1" autoComplete="off" /></label>
              </div>
              <div className="field"><label htmlFor="f-naam">Naam</label><input id="f-naam" name="naam" type="text" required autoComplete="name" /></div>
              <div className="field"><label htmlFor="f-bedrijf">Bedrijf</label><input id="f-bedrijf" name="bedrijf" type="text" autoComplete="organization" /></div>
              <div className="field"><label htmlFor="f-tel">Telefoon</label><input id="f-tel" name="telefoon" type="tel" required autoComplete="tel" /></div>
              <div className="field"><label htmlFor="f-omvang">Projectomvang</label><input id="f-omvang" name="omvang" type="text" placeholder="bv. €250K" /></div>
              <div className="field full"><label htmlFor="f-omschrijving">Korte omschrijving</label><textarea id="f-omschrijving" name="omschrijving" rows="3"></textarea></div>
              <div className="full" style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
                <button type="submit" className="btn btn-primary" disabled={status === "submitting"}>
                  {status === "submitting" ? "Verzenden…" : <>Verzend opnameformulier <span className="arrow">→</span></>}
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="contact-info">
          <span>J. BERENDSEN</span>
          <span>·</span>
          <a href="tel:+31623456789" style={{ color: "var(--paper)" }}>06 23 45 67 89</a>
          <span>·</span>
          <a href="mailto:jan@muttermanagement.nl" style={{ color: "var(--paper)" }}>JAN@MUTTERMANAGEMENT.NL</a>
          <span>·</span>
          <span>PIETER CALANDLAAN 1255 — AMSTERDAM</span>
        </div>
      </div>
    </div>
  </section>
  );
};

const Footer = () => (
  <footer className="site-footer">
    <div className="footer-revisies">
      <div className="rev-head">REVISIE-HISTORIE</div>
      <div className="rev-table">
        <div className="rev-cell rev-th">REV.</div>
        <div className="rev-cell rev-th">DATUM</div>
        <div className="rev-cell rev-th">OMSCHRIJVING</div>
        <div className="rev-cell rev-th">GET.</div>

        <div className="rev-cell rev-current">A</div>
        <div className="rev-cell">2026-05</div>
        <div className="rev-cell">EERSTE PUBLICATIE</div>
        <div className="rev-cell">JB</div>
      </div>
    </div>
    <div className="inner">
      <div>© 2026 MUTTER MANAGEMENT B.V.</div>
      <div className="center">KVK 92345678 &nbsp;·&nbsp; BTW NL004500001B01</div>
      <div className="right">
        <span>EINDE BLAD</span>
        <span className="end-line"></span>
      </div>
    </div>
  </footer>
);

Object.assign(window, { Header, Hero, Tussenblad, Inhoudsopgave, Profiel, Diensten, Werkwijze, Sectoren, Contact, Footer, Bladteller });
