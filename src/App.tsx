import { useState, FormEvent } from "react";
import { submitContactForm, ContactFormData } from "./submitForm";

// Preview images
import bakeryHero from "./assets/preview-bakery-hero.jpg";
import bakeryPain from "./assets/preview-bakery-pain.jpg";
import reynardHero from "./assets/preview-reynard-hero.jpg";
import reynardConsult from "./assets/preview-reynard-consult.jpg";
import autoProHero from "./assets/preview-autopro-hero.jpg";
import autoProFacade from "./assets/preview-autopro-facade.jpg";

// ─── Design Tokens ───────────────────────────────────────────────
const t = {
  textDark: "#12161D",
  accent: "#243447",
  bgMineral: "#F5F7F8",
  white: "#FFFFFF",
  border: "#D8DEE5",
  textSec: "#5F6B78",
  green: "#647A70",
  greenBg: "#EDF3F0",
};

// ─── Global Styles ───────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; -webkit-font-smoothing: antialiased; }
    body { font-family: 'Inter', sans-serif; color: ${t.textDark}; background: ${t.white}; line-height: 1.75; font-size: 16px; }
    h1, h2, h3, h4, h5, h6, button { font-family: 'Manrope', sans-serif; }
    img { max-width: 100%; display: block; }
    a { color: inherit; text-decoration: none; }
    .mj-accent { display: block; width: 48px; height: 3px; background: ${t.accent}; border-radius: 2px; }
    .mj-accent--green { background: ${t.green}; }
    .mj-section { padding: 80px 24px; }
    .mj-section--mineral { background: ${t.bgMineral}; }
    .mj-section--white { background: ${t.white}; }
    .mj-inner { max-width: 1200px; margin: 0 auto; }
    @media (max-width: 768px) { .mj-section { padding: 56px 20px; } }
    @media (max-width: 900px) { .mj-grid { grid-template-columns: repeat(2, 1fr) !important; } }
    @media (max-width: 600px) { .mj-grid { grid-template-columns: 1fr !important; } }
    @media (max-width: 768px) { .mj-nav-desktop { display: none !important; } .mj-nav-mobile-btn { display: flex !important; } }
  `}</style>
);

// ─── Primitives ──────────────────────────────────────────────────
function Button({ children, variant = "primary", href, onClick, style: s, type }: {
  children: React.ReactNode; variant?: "primary" | "secondary" | "text";
  href?: string; onClick?: () => void; style?: React.CSSProperties; type?: "submit" | "button";
}) {
  const base: React.CSSProperties = {
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    height: 48, padding: "0 28px", borderRadius: 12,
    fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: 15,
    cursor: "pointer", border: "none", transition: "all 0.2s ease",
    textDecoration: "none", whiteSpace: "nowrap",
  };
  const variants: Record<string, React.CSSProperties> = {
    primary: { ...base, background: t.textDark, color: "#fff" },
    secondary: { ...base, background: t.white, color: t.textDark, border: `1px solid ${t.border}` },
    text: { ...base, background: "transparent", color: t.accent, padding: 0, height: "auto" },
  };
  const Tag = href ? "a" : "button";
  return <Tag href={href} onClick={onClick} type={type} style={{ ...variants[variant], ...s }}>{children}</Tag>;
}

function SectionTitle({ overline, title, subtitle, accent = true, center = false }: {
  overline?: string; title: string; subtitle?: string; accent?: boolean; center?: boolean;
}) {
  return (
    <div style={{ marginBottom: 48, textAlign: center ? "center" : "left", maxWidth: center ? 720 : undefined, margin: center ? "0 auto 48px" : undefined }}>
      {accent && <span className="mj-accent" style={{ margin: center ? "0 auto 16px" : "0 0 16px" }} />}
      {overline && <p style={{ fontSize: 13, fontWeight: 600, fontFamily: "'Manrope',sans-serif", letterSpacing: "0.06em", textTransform: "uppercase", color: t.accent, marginBottom: 12, opacity: 0.7 }}>{overline}</p>}
      <h2 style={{ fontSize: "clamp(28px,4vw,36px)", lineHeight: 1.22, fontWeight: 700, color: t.textDark, marginBottom: subtitle ? 16 : 0 }}>{title}</h2>
      {subtitle && <p style={{ fontSize: 17, lineHeight: 1.7, color: t.textSec, maxWidth: 720 }}>{subtitle}</p>}
    </div>
  );
}

function Card({ children, style: s }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return <div style={{ background: t.white, border: `1px solid ${t.border}`, borderRadius: 16, padding: 32, ...s }}>{children}</div>;
}

function Grid({ children, cols = 3, gap = 24 }: { children: React.ReactNode; cols?: number; gap?: number }) {
  return <div className="mj-grid" style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap }}>{children}</div>;
}

function ProcessCard({ number, title, desc }: { number: string; title: string; desc: string }) {
  return (
    <Card style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <span style={{ fontFamily: "'Manrope',sans-serif", fontWeight: 700, fontSize: 13, color: t.accent, background: t.bgMineral, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 8 }}>{number}</span>
      <h4 style={{ fontSize: 18, fontWeight: 650, lineHeight: 1.35 }}>{title}</h4>
      <p style={{ fontSize: 15, lineHeight: 1.65, color: t.textSec }}>{desc}</p>
    </Card>
  );
}

function FeatureCard({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <Card>
      <div style={{ fontSize: 22, marginBottom: 14 }}>{icon}</div>
      <h4 style={{ fontSize: 17, fontWeight: 650, lineHeight: 1.35, marginBottom: 8 }}>{title}</h4>
      <p style={{ fontSize: 15, lineHeight: 1.65, color: t.textSec }}>{desc}</p>
    </Card>
  );
}

function IncludedItem({ text, included = true }: { text: string; included?: boolean }) {
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "10px 0" }}>
      <span style={{ flexShrink: 0, width: 20, height: 20, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, marginTop: 2, background: included ? t.greenBg : t.bgMineral, color: included ? t.green : t.textSec }}>{included ? "✓" : "—"}</span>
      <span style={{ fontSize: 15, lineHeight: 1.6, color: included ? t.textDark : t.textSec }}>{text}</span>
    </div>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: `1px solid ${t.border}` }}>
      <button onClick={() => setOpen(!open)} style={{ width: "100%", background: "none", border: "none", padding: "20px 0", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", textAlign: "left", gap: 16 }}>
        <span style={{ fontSize: 16, fontWeight: 600, lineHeight: 1.45, color: t.textDark }}>{q}</span>
        <span style={{ flexShrink: 0, fontSize: 18, fontWeight: 400, color: t.textSec, transform: open ? "rotate(45deg)" : "none", transition: "transform 0.2s" }}>+</span>
      </button>
      {open && <div style={{ paddingBottom: 20 }}><p style={{ fontSize: 15, lineHeight: 1.7, color: t.textSec }}>{a}</p></div>}
    </div>
  );
}

function StatBlock({ value, label }: { value: string; label: string }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontSize: 32, fontWeight: 700, fontFamily: "'Manrope',sans-serif", color: t.textDark, lineHeight: 1.1, marginBottom: 6 }}>{value}</div>
      <div style={{ fontSize: 14, color: t.textSec }}>{label}</div>
    </div>
  );
}

// ─── Header ──────────────────────────────────────────────────────
function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = [
    { label: "Méthode", href: "#methode" },
    { label: "Services", href: "#services" },
    { label: "Offre", href: "#offre" },
    { label: "Cadre", href: "#cadre" },
  ];
  return (
    <header style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(255,255,255,0.92)", backdropFilter: "blur(12px)", borderBottom: `1px solid ${t.border}` }}>
      <div className="mj-inner" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 64, padding: "0 24px" }}>
        <a href="#" style={{ fontFamily: "'Manrope',sans-serif", fontWeight: 700, fontSize: 20, color: t.textDark, letterSpacing: "-0.02em" }}>Majéio</a>
        <nav style={{ display: "flex", alignItems: "center", gap: 32 }} className="mj-nav-desktop">
          {navItems.map(n => <a key={n.label} href={n.href} style={{ fontSize: 14, fontWeight: 500, color: t.textSec, transition: "color 0.15s" }}>{n.label}</a>)}
          <Button variant="primary" href="#contact" style={{ height: 40, fontSize: 14, padding: "0 20px" }}>Nous contacter</Button>
        </nav>
        <button className="mj-nav-mobile-btn" onClick={() => setMenuOpen(!menuOpen)} style={{ display: "none", alignItems: "center", justifyContent: "center", background: "none", border: "none", cursor: "pointer", width: 40, height: 40 }}>
          <span style={{ fontSize: 22, color: t.textDark }}>{menuOpen ? "✕" : "☰"}</span>
        </button>
      </div>
      {menuOpen && (
        <div style={{ padding: "16px 24px 24px", borderTop: `1px solid ${t.border}`, display: "flex", flexDirection: "column", gap: 16, background: t.white }}>
          {navItems.map(n => <a key={n.label} href={n.href} onClick={() => setMenuOpen(false)} style={{ fontSize: 16, fontWeight: 500, color: t.textDark, padding: "8px 0" }}>{n.label}</a>)}
          <Button variant="primary" href="#contact" style={{ marginTop: 8 }}>Nous contacter</Button>
        </div>
      )}
    </header>
  );
}

// ─── Hero ────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="mj-section mj-section--white" style={{ paddingTop: 96, paddingBottom: 96 }}>
      <div className="mj-inner" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
        <span className="mj-accent" style={{ margin: "0 auto 24px" }} />
        <h1 style={{ fontSize: "clamp(36px,5.5vw,56px)", lineHeight: 1.14, fontWeight: 700, maxWidth: 780, marginBottom: 20, letterSpacing: "-0.02em" }}>
          Des systèmes digitaux conçus pour produire des résultats concrets
        </h1>
        <p style={{ fontSize: "clamp(16px,2vw,18px)", lineHeight: 1.7, color: t.textSec, maxWidth: 580, marginBottom: 40 }}>
          Automatisation, pages de conversion, workflows structurés. Nous construisons les outils qui font tourner votre acquisition — sans bruit, sans complexité inutile.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
          <Button variant="primary" href="#offre">Découvrir l'offre</Button>
          <Button variant="secondary" href="#methode">Voir la méthode</Button>
        </div>
        <div style={{ marginTop: 64, display: "flex", gap: 48, justifyContent: "center", flexWrap: "wrap" }}>
          <StatBlock value="48h" label="Délai de livraison moyen" />
          <StatBlock value="100%" label="Validation humaine" />
          <StatBlock value="0" label="Maintenance à gérer" />
        </div>
      </div>
    </section>
  );
}

// ─── Positionnement ──────────────────────────────────────────────
function Positioning() {
  return (
    <section className="mj-section mj-section--mineral">
      <div className="mj-inner">
        <SectionTitle overline="Ce que nous faisons" title="Des systèmes digitaux, pas des promesses" subtitle="Majéio conçoit et déploie des systèmes d'exécution digitale : automatisation, pages de conversion, workflows de qualification. Chaque projet est cadré, livré et documenté." />
        <Grid cols={3}>
          <FeatureCard icon="⚙️" title="Automatisation" desc="Workflows n8n, scraping structuré, qualification automatisée. Les processus répétitifs deviennent des systèmes fiables." />
          <FeatureCard icon="◧" title="Pages de conversion" desc="Landing pages conçues pour convertir, livrées clé en main. Un site, un objectif, un résultat mesurable." />
          <FeatureCard icon="△" title="Systèmes IA appliqués" desc="Intégration d'IA dans des workflows concrets : classification, génération de contenu, analyse de données métier." />
        </Grid>
      </div>
    </section>
  );
}

// ─── Méthode ─────────────────────────────────────────────────────
function Method() {
  return (
    <section className="mj-section mj-section--white" id="methode">
      <div className="mj-inner">
        <SectionTitle overline="Méthode" title="Un cadre clair, de la commande à la livraison" subtitle="Chaque projet suit un processus structuré. Pas de zone grise, pas de surprise. Vous savez ce qui est fait, quand, et comment." />
        <Grid cols={4}>
          <ProcessCard number="01" title="Qualification" desc="Analyse de votre activité, de votre cible et de vos besoins. Proposition adaptée et preview personnalisée." />
          <ProcessCard number="02" title="Brief & cadrage" desc="Validation du périmètre, collecte des éléments, confirmation du planning. Acompte déclenche la production." />
          <ProcessCard number="03" title="Production" desc="Conception, intégration et vérification en interne. Validation humaine systématique avant tout envoi." />
          <ProcessCard number="04" title="Livraison" desc="Livrable remis après validation finale et solde. Hébergement sur votre compte. Une série de retouches mineures incluse." />
        </Grid>
      </div>
    </section>
  );
}

// ─── Services ────────────────────────────────────────────────────
function Services() {
  return (
    <section className="mj-section mj-section--mineral" id="services">
      <div className="mj-inner">
        <SectionTitle overline="Champs d'action" title="Ce que Majéio peut construire pour vous" />
        <Grid cols={2}>
          {[
            { title: "Landing pages clé en main", desc: "Pages de conversion one-shot pour entreprises locales. Livrées sur votre hébergement, sans engagement de maintenance." },
            { title: "Workflows d'automatisation", desc: "Systèmes n8n pour automatiser scraping, qualification, relances, reporting. Conçus pour tourner sans intervention." },
            { title: "Systèmes de qualification", desc: "Pipelines de scoring et de tri automatisé pour identifier et prioriser vos prospects les plus pertinents." },
            { title: "Intégrations IA sur mesure", desc: "Modules IA intégrés à vos outils existants : classification, analyse documentaire, génération de contenu structuré." },
          ].map(s => (
            <Card key={s.title}>
              <h4 style={{ fontSize: 18, fontWeight: 650, marginBottom: 10 }}>{s.title}</h4>
              <p style={{ fontSize: 15, lineHeight: 1.65, color: t.textSec }}>{s.desc}</p>
              <span className="mj-accent" style={{ marginTop: 20 }} />
            </Card>
          ))}
        </Grid>
      </div>
    </section>
  );
}

// ─── Offre Landing Pages ─────────────────────────────────────────
function OffreLandingPages() {
  return (
    <section className="mj-section mj-section--white" id="offre">
      <div className="mj-inner">
        <SectionTitle overline="Offre actuelle" title="Landing page one-shot pour entreprises locales" subtitle="Une page de conversion professionnelle, livrée rapidement, sans engagement long terme. Vous gardez la main sur votre hébergement et vos contenus." />
        <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 340px" }}>
            <Card>
              <h4 style={{ fontSize: 16, fontWeight: 650, marginBottom: 16, color: t.green }}>Ce qui est inclus</h4>
              <IncludedItem text="Page de conversion responsive, conçue pour votre activité" />
              <IncludedItem text="Design professionnel et contenus intégrés" />
              <IncludedItem text="Preview personnalisée avant engagement" />
              <IncludedItem text="Livraison sur votre hébergement (Hostinger ou équivalent)" />
              <IncludedItem text="1 série de retouches mineures après livraison" />
              <IncludedItem text="Validation humaine systématique avant envoi" />
            </Card>
          </div>
          <div style={{ flex: "1 1 340px" }}>
            <Card>
              <h4 style={{ fontSize: 16, fontWeight: 650, marginBottom: 16, color: t.textSec }}>Ce qui n'est pas inclus</h4>
              <IncludedItem included={false} text="Maintenance ou support long terme" />
              <IncludedItem included={false} text="Hébergement géré par Majéio" />
              <IncludedItem included={false} text="Refonte complète après livraison" />
              <IncludedItem included={false} text="Rédaction de contenu éditorial complet" />
              <IncludedItem included={false} text="SEO avancé ou stratégie marketing" />
              <IncludedItem included={false} text="Formation ou accompagnement continu" />
            </Card>
          </div>
        </div>
        <div style={{ marginTop: 32, textAlign: "center" }}>
          <p style={{ fontSize: 14, color: t.textSec, marginBottom: 16 }}>Paiement complet avant livraison finale. La preview n'est pas le site final.</p>
          <Button variant="primary" href="#contact">Demander une preview</Button>
        </div>
      </div>
    </section>
  );
}

// ─── Preview Miniatures ──────────────────────────────────────────

function BakeryPreview() {
  const bk = { bg: "#f5f0ea", fg: "#3b2316", card: "#ede7dd", secondary: "#e4dcd0", accent: "#946b3c", muted: "#7a6b5e", border: "#d9d0c4" };
  return (
    <div style={{ borderRadius: 8, overflow: "hidden", background: bk.bg, height: 280, fontSize: 0, border: `1px solid ${bk.border}`, fontFamily: "'DM Sans',sans-serif" }}>
      <div style={{ height: 18, background: bk.bg, borderBottom: `1px solid ${bk.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 10px" }}>
        <span style={{ fontSize: 5.5, fontWeight: 600, color: bk.fg }}>Boulangerie Léon Marchand</span>
        <div style={{ display: "flex", gap: 8 }}>{["La maison", "Spécialités", "Horaires", "Contact"].map(l => <span key={l} style={{ fontSize: 4, color: bk.muted }}>{l}</span>)}</div>
      </div>
      <div style={{ height: 80, position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 10px 8px" }}>
        <img src={bakeryHero} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(59,35,22,0.4)" }} />
        <span style={{ position: "relative", zIndex: 1, fontSize: 3.5, color: "rgba(255,255,255,0.6)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 2 }}>Fabrication artisanale · Cuisson du jour</span>
        <span style={{ position: "relative", zIndex: 1, fontSize: 9, fontWeight: 700, color: "#fff", lineHeight: 1.15, marginBottom: 3 }}>Le bon pain,<br />chaque matin.</span>
        <span style={{ position: "relative", zIndex: 1, fontSize: 4, color: "rgba(255,255,255,0.8)", marginBottom: 5, lineHeight: 1.4 }}>Pains au levain, viennoiseries feuilletées et douceurs maison.</span>
        <div style={{ position: "relative", zIndex: 1, display: "flex", gap: 4 }}>
          <span style={{ fontSize: 3.5, background: bk.bg, color: bk.fg, padding: "2px 6px", borderRadius: 2, fontWeight: 500 }}>Nos spécialités</span>
          <span style={{ fontSize: 3.5, border: "1px solid rgba(255,255,255,0.35)", color: "#fff", padding: "2px 6px", borderRadius: 2, fontWeight: 500 }}>Horaires & accès</span>
        </div>
      </div>
      <div style={{ padding: "8px 10px 6px", display: "flex", gap: 8, alignItems: "flex-start" }}>
        <div style={{ flex: 1 }}>
          <span style={{ fontSize: 3.5, color: bk.accent, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 500 }}>La maison</span>
          <p style={{ fontSize: 5.5, fontWeight: 600, color: bk.fg, lineHeight: 1.25, margin: "2px 0" }}>Une boulangerie de quartier, ouverte depuis 2011.</p>
          <p style={{ fontSize: 3.5, color: bk.muted, lineHeight: 1.45 }}>Installés rue des Martyrs depuis plus de dix ans.</p>
        </div>
        <img src={bakeryPain} alt="" style={{ width: 55, height: 38, borderRadius: 3, objectFit: "cover", flexShrink: 0 }} />
      </div>
      <div style={{ display: "flex", gap: 4, padding: "0 10px 6px" }}>
        {[{ icon: "🌾", t: "Levain naturel" }, { icon: "🕐", t: "Cuit sur place" }, { icon: "♥", t: "Fait main" }].map(c => (
          <div key={c.t} style={{ flex: 1, background: bk.card, borderRadius: 3, padding: "4px 5px" }}>
            <span style={{ fontSize: 5 }}>{c.icon}</span>
            <p style={{ fontSize: 4, fontWeight: 600, color: bk.fg, margin: "1px 0" }}>{c.t}</p>
          </div>
        ))}
      </div>
      <div style={{ background: bk.secondary, padding: "6px 10px" }}>
        <div style={{ textAlign: "center", marginBottom: 4 }}>
          <span style={{ fontSize: 3.5, color: bk.accent, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 500 }}>Nos spécialités</span>
          <p style={{ fontSize: 5.5, fontWeight: 600, color: bk.fg }}>Ce qui sort de notre fournil</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 3 }}>
          {["Pain de campagne", "Baguette tradition", "Croissant pur beurre", "Pain aux céréales", "Brioche tressée", "Flan pâtissier"].map(n => (
            <div key={n} style={{ background: bk.bg, borderRadius: 3, padding: "3px 4px" }}><span style={{ fontSize: 3.8, fontWeight: 600, color: bk.fg }}>{n}</span></div>
          ))}
        </div>
      </div>
      <div style={{ borderTop: `1px solid ${bk.border}`, padding: "4px 10px", display: "flex", justifyContent: "space-between", alignItems: "center", background: bk.bg }}>
        <span style={{ fontSize: 4, fontWeight: 500, color: bk.fg }}>Boulangerie Léon Marchand</span>
        <span style={{ fontSize: 3.5, color: bk.muted }}>42 rue des Martyrs, 75009 Paris</span>
      </div>
    </div>
  );
}

function ReynardPreview() {
  const rn = { bg: "#f8f6f3", fg: "#253042", primary: "#1f2d47", secondary: "#edebe8", accent: "#ac8a5e", muted: "#6a7180", border: "#dcdfe5" };
  return (
    <div style={{ borderRadius: 8, overflow: "hidden", background: rn.bg, height: 280, fontSize: 0, border: `1px solid ${rn.border}`, fontFamily: "'DM Sans',sans-serif" }}>
      <div style={{ height: 18, background: rn.bg, borderBottom: `1px solid ${rn.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 10px" }}>
        <span style={{ fontSize: 5.5, color: rn.fg }}><strong style={{ fontWeight: 600 }}>Reynard</strong> <span style={{ fontWeight: 400, color: rn.muted }}>Avocats</span></span>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {["Le cabinet", "Expertises", "Méthode", "Contact"].map(l => <span key={l} style={{ fontSize: 4, color: rn.muted }}>{l}</span>)}
          <span style={{ fontSize: 3.5, background: rn.primary, color: rn.bg, padding: "1.5px 5px", borderRadius: 2, fontWeight: 500 }}>Prendre rendez-vous</span>
        </div>
      </div>
      <div style={{ height: 75, position: "relative", overflow: "hidden", display: "flex", alignItems: "center", padding: "0 10px" }}>
        <img src={reynardHero} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(31,45,71,0.7)" }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: "60%" }}>
          <span style={{ fontSize: 8, fontWeight: 600, color: rn.bg, lineHeight: 1.2, display: "block", marginBottom: 3 }}>Défendre vos intérêts avec rigueur et clarté</span>
          <span style={{ fontSize: 3.5, color: "rgba(248,246,243,0.7)", lineHeight: 1.4, display: "block", marginBottom: 4 }}>Méthode, disponibilité et résolution concrète.</span>
          <div style={{ display: "flex", gap: 3 }}>
            <span style={{ fontSize: 3, background: rn.bg, color: rn.primary, padding: "1.5px 5px", borderRadius: 2, fontWeight: 500 }}>Prendre rendez-vous</span>
            <span style={{ fontSize: 3, border: "1px solid rgba(248,246,243,0.3)", color: rn.bg, padding: "1.5px 5px", borderRadius: 2, fontWeight: 500 }}>Découvrir le cabinet</span>
          </div>
        </div>
      </div>
      <div style={{ padding: "7px 10px 5px", display: "flex", gap: 8, alignItems: "flex-start" }}>
        <div style={{ flex: 1 }}>
          <span style={{ fontSize: 3.5, color: rn.accent, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 500 }}>Le cabinet</span>
          <p style={{ fontSize: 5, fontWeight: 600, color: rn.fg, lineHeight: 1.25, margin: "2px 0" }}>Une pratique exigeante au service de vos intérêts</p>
          <p style={{ fontSize: 3.5, color: rn.muted, lineHeight: 1.4 }}>Droit civil, droit du travail, droit immobilier et droit commercial.</p>
        </div>
        <img src={reynardConsult} alt="" style={{ width: 48, height: 36, borderRadius: 2, objectFit: "cover", flexShrink: 0 }} />
      </div>
      <div style={{ display: "flex", gap: 4, padding: "0 10px 5px" }}>
        {[{ icon: "⚖", t: "Rigueur juridique" }, { icon: "👥", t: "Relation directe" }, { icon: "📖", t: "Clarté" }].map(c => (
          <div key={c.t} style={{ flex: 1, display: "flex", gap: 3, alignItems: "flex-start" }}>
            <span style={{ fontSize: 5, lineHeight: 1 }}>{c.icon}</span>
            <p style={{ fontSize: 3.8, fontWeight: 600, color: rn.fg }}>{c.t}</p>
          </div>
        ))}
      </div>
      <div style={{ background: rn.secondary, padding: "5px 10px" }}>
        <div style={{ textAlign: "center", marginBottom: 3 }}>
          <span style={{ fontSize: 3.5, color: rn.accent, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 500 }}>Domaines d'intervention</span>
          <p style={{ fontSize: 5, fontWeight: 600, color: rn.fg }}>Des compétences ciblées</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 3 }}>
          {["Droit du travail", "Droit immobilier", "Droit de la famille", "Contentieux civil", "Droit commercial", "Conseil entreprises"].map(n => (
            <div key={n} style={{ background: rn.bg, borderRadius: 2, padding: "3px 4px", border: `1px solid ${rn.border}` }}><span style={{ fontSize: 3.5, fontWeight: 600, color: rn.fg }}>{n}</span></div>
          ))}
        </div>
      </div>
      <div style={{ borderTop: `1px solid ${rn.border}`, padding: "4px 10px", display: "flex", justifyContent: "space-between", alignItems: "center", background: rn.bg }}>
        <span style={{ fontSize: 4, color: rn.fg }}><strong style={{ fontWeight: 600 }}>Reynard</strong> <span style={{ fontWeight: 400, color: rn.muted }}>Avocats</span></span>
        <span style={{ fontSize: 3.5, color: rn.muted }}>14 rue du Fg Saint-Honoré, 75008 Paris</span>
      </div>
    </div>
  );
}

function AutoProPreview() {
  const ap = { bg: "#f7f6f4", fg: "#232a33", primary: "#272f3a", card: "#ffffff", secondary: "#e8e9ec", accent: "#c24a1a", muted: "#6a6f78", border: "#dcdfe5" };
  return (
    <div style={{ borderRadius: 8, overflow: "hidden", background: ap.bg, height: 280, fontSize: 0, border: `1px solid ${ap.border}`, fontFamily: "'DM Sans',sans-serif" }}>
      <div style={{ height: 18, background: ap.card, borderBottom: `1px solid ${ap.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 10px" }}>
        <span style={{ fontSize: 5.5, fontWeight: 700, color: ap.fg }}>Garage <span style={{ color: ap.accent }}>AutoPro</span> 31</span>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {["Services", "Atelier", "Horaires", "Contact"].map(l => <span key={l} style={{ fontSize: 4, color: ap.muted }}>{l}</span>)}
          <span style={{ fontSize: 3.5, background: ap.accent, color: "#fff", padding: "1.5px 5px", borderRadius: 3, fontWeight: 600 }}>Demander un devis</span>
        </div>
      </div>
      <div style={{ height: 78, position: "relative", overflow: "hidden", display: "flex", alignItems: "center", padding: "0 10px" }}>
        <img src={autoProHero} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.4 }} />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to right, ${ap.primary}, rgba(39,47,58,0.8), rgba(39,47,58,0.4))` }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: "65%" }}>
          <span style={{ fontSize: 8.5, fontWeight: 700, color: ap.bg, lineHeight: 1.15, display: "block", marginBottom: 3 }}>Votre garage auto <span style={{ color: ap.accent }}>de confiance</span> à Toulouse</span>
          <span style={{ fontSize: 3.5, color: "rgba(247,246,244,0.75)", lineHeight: 1.4, display: "block", marginBottom: 5 }}>Entretien, réparation et diagnostic : un atelier local.</span>
          <div style={{ display: "flex", gap: 3 }}>
            <span style={{ fontSize: 3, background: ap.accent, color: "#fff", padding: "2px 5px", borderRadius: 3, fontWeight: 600 }}>Demander un devis</span>
            <span style={{ fontSize: 3, border: "1px solid rgba(247,246,244,0.3)", color: ap.bg, padding: "2px 5px", borderRadius: 3, fontWeight: 500 }}>Nos services</span>
          </div>
        </div>
      </div>
      <div style={{ padding: "7px 10px 5px", display: "flex", gap: 8, alignItems: "flex-start" }}>
        <div style={{ position: "relative", flexShrink: 0 }}>
          <img src={autoProFacade} alt="" style={{ width: 55, height: 38, borderRadius: 3, objectFit: "cover" }} />
          <span style={{ position: "absolute", bottom: -2, right: -2, background: ap.accent, color: "#fff", fontSize: 3, fontWeight: 700, padding: "1px 3px", borderRadius: 2 }}>Depuis 2012</span>
        </div>
        <div style={{ flex: 1 }}>
          <span style={{ fontSize: 3.5, color: ap.accent, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>Notre atelier</span>
          <p style={{ fontSize: 5, fontWeight: 700, color: ap.fg, lineHeight: 1.25, margin: "2px 0" }}>Un garage local, organisé et transparent</p>
          <p style={{ fontSize: 3.5, color: ap.muted, lineHeight: 1.4 }}>Diagnostic juste, devis clair, travail bien fait.</p>
        </div>
      </div>
      <div style={{ background: ap.secondary, padding: "5px 10px" }}>
        <div style={{ textAlign: "center", marginBottom: 3 }}>
          <span style={{ fontSize: 3.5, color: ap.accent, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>Nos services</span>
          <p style={{ fontSize: 5, fontWeight: 700, color: ap.fg }}>Ce que nous faisons, bien</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 3 }}>
          {["Révision & Entretien", "Diagnostic", "Freinage", "Pneumatiques", "Vidange & Fluides", "Pré-CT"].map(n => (
            <div key={n} style={{ background: ap.card, borderRadius: 3, padding: "3px 4px", border: `1px solid ${ap.border}` }}><span style={{ fontSize: 3.5, fontWeight: 700, color: ap.fg }}>{n}</span></div>
          ))}
        </div>
      </div>
      <div style={{ padding: "4px 10px", display: "flex", justifyContent: "space-between", alignItems: "center", background: ap.primary }}>
        <span style={{ fontSize: 4, fontWeight: 700, color: ap.bg }}>Garage <span style={{ color: ap.accent }}>AutoPro</span> 31</span>
        <span style={{ fontSize: 3.5, color: "rgba(247,246,244,0.5)" }}>14 rue des Ateliers, 31770 Colomiers</span>
      </div>
    </div>
  );
}

// ─── Exemples / Réalisations ─────────────────────────────────────
function Exemples() {
  return (
    <section className="mj-section mj-section--mineral">
      <div className="mj-inner">
        <SectionTitle overline="Réalisations" title="Des projets livrés, pas des maquettes" subtitle="Quelques exemples de pages conçues et livrées pour des entreprises locales." />
        <Grid cols={3}>
          <Card><div style={{ marginBottom: 20 }}><BakeryPreview /></div><p style={{ fontSize: 12, fontWeight: 600, fontFamily: "'Manrope',sans-serif", textTransform: "uppercase", letterSpacing: "0.05em", color: t.accent, marginBottom: 6, opacity: 0.7 }}>Landing page</p><h4 style={{ fontSize: 17, fontWeight: 650, marginBottom: 6 }}>Boulangerie Léon Marchand</h4><p style={{ fontSize: 14, lineHeight: 1.6, color: t.textSec }}>Page vitrine avec formulaire de contact et horaires. Livraison 36h.</p></Card>
          <Card><div style={{ marginBottom: 20 }}><ReynardPreview /></div><p style={{ fontSize: 12, fontWeight: 600, fontFamily: "'Manrope',sans-serif", textTransform: "uppercase", letterSpacing: "0.05em", color: t.accent, marginBottom: 6, opacity: 0.7 }}>Landing page</p><h4 style={{ fontSize: 17, fontWeight: 650, marginBottom: 6 }}>Cabinet Reynard Avocats</h4><p style={{ fontSize: 14, lineHeight: 1.6, color: t.textSec }}>Page de prise de rendez-vous avec présentation des domaines d'intervention.</p></Card>
          <Card><div style={{ marginBottom: 20 }}><AutoProPreview /></div><p style={{ fontSize: 12, fontWeight: 600, fontFamily: "'Manrope',sans-serif", textTransform: "uppercase", letterSpacing: "0.05em", color: t.accent, marginBottom: 6, opacity: 0.7 }}>Landing page</p><h4 style={{ fontSize: 17, fontWeight: 650, marginBottom: 6 }}>Garage AutoPro 31</h4><p style={{ fontSize: 14, lineHeight: 1.6, color: t.textSec }}>Page locale avec devis en ligne et avis clients intégrés.</p></Card>
        </Grid>
      </div>
    </section>
  );
}

// ─── Cadre de travail ────────────────────────────────────────────
function CadreTravail() {
  return (
    <section className="mj-section mj-section--white" id="cadre">
      <div className="mj-inner">
        <SectionTitle overline="Cadre de travail" title="Comment nous fonctionnons" subtitle="Un cadre simple et transparent. Vous savez exactement à quoi vous engager." />
        <Grid cols={2}>
          <Card>
            <h4 style={{ fontSize: 17, fontWeight: 650, marginBottom: 14 }}>Processus de validation</h4>
            <p style={{ fontSize: 15, lineHeight: 1.65, color: t.textSec, marginBottom: 12 }}>Chaque livrable est vérifié en interne avant envoi. Aucun site n'est livré sans validation humaine. Vous recevez une preview avant de vous engager, et un livrable finalisé après paiement.</p>
            <span className="mj-accent mj-accent--green" />
          </Card>
          <Card>
            <h4 style={{ fontSize: 17, fontWeight: 650, marginBottom: 14 }}>Limites claires</h4>
            <p style={{ fontSize: 15, lineHeight: 1.65, color: t.textSec, marginBottom: 12 }}>Nous livrons un produit fini, pas un contrat de service. Pas de maintenance, pas de support long terme, pas d'hébergement à notre charge. C'est ce qui nous permet de rester rapides et accessibles.</p>
            <span className="mj-accent" />
          </Card>
        </Grid>
      </div>
    </section>
  );
}

// ─── Réassurance ─────────────────────────────────────────────────
function Reassurance() {
  return (
    <section className="mj-section mj-section--mineral">
      <div className="mj-inner">
        <SectionTitle center overline="Pourquoi Majéio" title="Ce qui nous différencie" />
        <Grid cols={4} gap={20}>
          {[
            { icon: "◉", title: "Cadre structuré", desc: "Chaque projet suit un process défini. Pas d'improvisation." },
            { icon: "⏱", title: "Exécution rapide", desc: "Livrables en 48h à 72h. Pas de cycles de validation interminables." },
            { icon: "✓", title: "Validation humaine", desc: "Aucun livrable n'est expédié automatiquement. Tout est vérifié." },
            { icon: "⊘", title: "Zéro maintenance", desc: "Un livrable propre, sur votre hébergement. Vous êtes autonome ensuite." },
          ].map(r => (
            <div key={r.title} style={{ textAlign: "center", padding: 16 }}>
              <div style={{ fontSize: 22, marginBottom: 10 }}>{r.icon}</div>
              <h4 style={{ fontSize: 15, fontWeight: 650, marginBottom: 6 }}>{r.title}</h4>
              <p style={{ fontSize: 14, lineHeight: 1.6, color: t.textSec }}>{r.desc}</p>
            </div>
          ))}
        </Grid>
      </div>
    </section>
  );
}

// ─── FAQ ─────────────────────────────────────────────────────────
function FAQ() {
  return (
    <section className="mj-section mj-section--white">
      <div className="mj-inner" style={{ maxWidth: 720 }}>
        <SectionTitle center title="Questions fréquentes" />
        <div>
          <FAQItem q="Comment fonctionne la preview ?" a="Nous créons un aperçu personnalisé de votre future page à partir d'informations publiques sur votre activité. Cette preview vous est envoyée gratuitement. Elle montre notre approche mais n'est pas le site final." />
          <FAQItem q="Que se passe-t-il après le paiement ?" a="Après le versement de l'acompte, nous lançons la production. Vous accédez à un espace de brief pour transmettre vos éléments. Le solde est demandé avant la livraison finale." />
          <FAQItem q="Est-ce que vous gérez l'hébergement ?" a="Non. Le site est livré sur votre propre hébergement (Hostinger ou équivalent). Nous vous accompagnons pour la mise en ligne mais ne gérons pas l'hébergement après livraison." />
          <FAQItem q="Combien de modifications sont incluses ?" a="Une seule série de retouches mineures est incluse après livraison. Les modifications structurelles ou les refontes ne sont pas couvertes." />
          <FAQItem q="Quel est le délai de livraison ?" a="En moyenne 48 à 72 heures après réception de tous vos éléments et validation du brief. Ce délai peut varier selon la complexité du projet." />
        </div>
      </div>
    </section>
  );
}

// ─── Contact Form (CTA Final) ────────────────────────────────────
function ContactForm() {
  const [formState, setFormState] = useState<'idle' | 'sent'>('idle');
  const [formData, setFormData] = useState<ContactFormData>({ name: '', email: '', company: '', message: '', type: 'preview' });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const success = submitContactForm(formData);
    if (success) setFormState('sent');
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "12px 16px", borderRadius: 12,
    border: `1px solid ${t.border}`, fontSize: 15,
    fontFamily: "'Inter',sans-serif", color: t.textDark,
    background: t.white, outline: "none",
  };

  return (
    <section className="mj-section mj-section--mineral" id="contact" style={{ paddingTop: 96, paddingBottom: 96 }}>
      <div className="mj-inner" style={{ maxWidth: 680, margin: "0 auto" }}>
        <span className="mj-accent" style={{ margin: "0 auto 24px" }} />
        <h2 style={{ fontSize: "clamp(28px,4vw,36px)", fontWeight: 700, lineHeight: 1.22, marginBottom: 16, textAlign: "center" }}>Un projet à lancer ?</h2>
        <p style={{ fontSize: 17, lineHeight: 1.7, color: t.textSec, marginBottom: 40, textAlign: "center" }}>
          Décrivez votre activité. Nous vous envoyons une preview personnalisée sous 24h, sans engagement.
        </p>

        {formState === 'sent' ? (
          <Card style={{ textAlign: "center", padding: 48 }}>
            <div style={{ fontSize: 32, marginBottom: 16 }}>✓</div>
            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Votre client email s'est ouvert</h3>
            <p style={{ fontSize: 15, color: t.textSec }}>Envoyez le message pré-rempli et nous vous répondons sous 24h.</p>
            <Button variant="secondary" onClick={() => setFormState('idle')} style={{ marginTop: 24 }}>Renvoyer un message</Button>
          </Card>
        ) : (
          <Card>
            {/* Type selector */}
            <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
              {[
                { value: 'preview' as const, label: "Demander une preview" },
                { value: 'contact' as const, label: "Question générale" },
              ].map(opt => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, type: opt.value })}
                  style={{
                    flex: 1, padding: "10px 16px", borderRadius: 10, fontSize: 14,
                    fontFamily: "'Manrope',sans-serif", fontWeight: 600, cursor: "pointer",
                    border: `1px solid ${formData.type === opt.value ? t.textDark : t.border}`,
                    background: formData.type === opt.value ? t.textDark : t.white,
                    color: formData.type === opt.value ? "#fff" : t.textSec,
                    transition: "all 0.15s",
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <div style={{ flex: "1 1 200px" }}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: t.textDark, display: "block", marginBottom: 6 }}>Nom</label>
                  <input required style={inputStyle} placeholder="Votre nom" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                </div>
                <div style={{ flex: "1 1 200px" }}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: t.textDark, display: "block", marginBottom: 6 }}>Email</label>
                  <input required type="email" style={inputStyle} placeholder="votre@email.fr" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                </div>
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: t.textDark, display: "block", marginBottom: 6 }}>Activité / entreprise</label>
                <input required style={inputStyle} placeholder="Ex : Boulangerie, cabinet d'avocats, garage auto…" value={formData.company} onChange={e => setFormData({ ...formData, company: e.target.value })} />
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: t.textDark, display: "block", marginBottom: 6 }}>
                  {formData.type === 'preview' ? "Décrivez brièvement votre activité et ce que vous recherchez" : "Votre message"}
                </label>
                <textarea required style={{ ...inputStyle, minHeight: 120, resize: "vertical" }} placeholder={formData.type === 'preview' ? "Ex : Je suis plombier à Lyon, je cherche une page simple pour être trouvé en ligne…" : "Votre question ou demande…"} value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} />
              </div>
              <Button type="submit" variant="primary" style={{ width: "100%", marginTop: 8 }}>
                {formData.type === 'preview' ? "Demander ma preview gratuite" : "Envoyer mon message"}
              </Button>
              <p style={{ fontSize: 13, color: t.textSec, textAlign: "center" }}>
                {formData.type === 'preview' ? "Votre client email s'ouvrira avec un message pré-rempli. Sans engagement." : "Nous répondons sous 24h en jours ouvrés."}
              </p>
            </form>
          </Card>
        )}
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background: t.textDark, color: "rgba(255,255,255,0.55)", padding: "48px 24px" }}>
      <div className="mj-inner" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24 }}>
        <div>
          <div style={{ fontFamily: "'Manrope',sans-serif", fontWeight: 700, fontSize: 18, color: "#fff", marginBottom: 6 }}>Majéio</div>
          <p style={{ fontSize: 13, lineHeight: 1.6 }}>Systèmes digitaux, automatisation, exécution structurée.</p>
        </div>
        <div style={{ display: "flex", gap: 24, fontSize: 13 }}>
          <a href="#methode" style={{ color: "rgba(255,255,255,0.55)" }}>Méthode</a>
          <a href="#services" style={{ color: "rgba(255,255,255,0.55)" }}>Services</a>
          <a href="#offre" style={{ color: "rgba(255,255,255,0.55)" }}>Offre</a>
          <a href="#contact" style={{ color: "rgba(255,255,255,0.55)" }}>Contact</a>
        </div>
      </div>
      <div className="mj-inner" style={{ marginTop: 32, paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.1)", fontSize: 12 }}>© 2026 Majéio. Tous droits réservés.</div>
    </footer>
  );
}

// ─── App ─────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <GlobalStyles />
      <Header />
      <main>
        <Hero />
        <Positioning />
        <Method />
        <Services />
        <OffreLandingPages />
        <Exemples />
        <CadreTravail />
        <Reassurance />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
