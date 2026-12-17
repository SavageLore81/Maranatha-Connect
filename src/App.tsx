import { useState } from "react";
import { BookOpen, CalendarDays, Church, Globe2, GraduationCap, HeartHandshake, Library, MessageCircle, ShieldCheck, Users } from "lucide-react";

type Language = "es" | "en";

const copy = {
  es: {
    eyebrow: "UNA FAMILIA · UNA MISIÓN · UN LUGAR",
    title: "Bienvenido a Maranatha Connect",
    subtitle: "Conectando la iglesia, la formación bíblica y nuestra comunidad.",
    church: "Iglesia",
    churchText: "Conoce nuestra congregación, actividades, eventos y formas de participar.",
    school: "Instituto Bíblico",
    schoolText: "Accede a tus cursos, clases, materiales y progreso académico.",
    enter: "Explorar sección",
    quick: "Un espacio para crecer juntos",
    quickText: "Estamos preparando un lugar digital donde la fe, el aprendizaje y la comunidad se encuentran.",
    calendar: "Calendario", library: "Biblioteca", communication: "Comunicación",
    secure: "Acceso seguro por roles",
    footer: "Instituto Bíblico Maranatha · Nombre y contenido institucional configurables",
    notice: "Versión inicial de presentación. Las cuentas, cursos y datos reales se conectarán en próximas etapas.",
    vision: "NUESTRA VISIÓN", choose: "ELIGE TU ESPACIO", tagline: "Dos áreas, una misma misión."
  },
  en: {
    eyebrow: "ONE FAMILY · ONE MISSION · ONE PLACE",
    title: "Welcome to Maranatha Connect",
    subtitle: "Connecting the church, biblical education, and our community.",
    church: "Church",
    churchText: "Discover our congregation, activities, events, and ways to get involved.",
    school: "Bible Institute",
    schoolText: "Access your courses, classes, learning materials, and academic progress.",
    enter: "Explore section",
    quick: "A place to grow together",
    quickText: "We are preparing a digital home where faith, learning, and community come together.",
    calendar: "Calendar", library: "Library", communication: "Communication",
    secure: "Role-based secure access",
    footer: "Instituto Bíblico Maranatha · Institutional name and content are configurable",
    notice: "Early presentation version. Accounts, courses, and real data will be connected in upcoming stages.",
    vision: "OUR VISION", choose: "CHOOSE YOUR SPACE", tagline: "Two areas, one shared mission."
  }
};

export default function App() {
  const [language, setLanguage] = useState<Language>("es");
  const [section, setSection] = useState<"home" | "church" | "school">("home");
  const t = copy[language];

  return <main className="app-shell">
    <header className="topbar">
      <a className="brand" href="#home" onClick={() => setSection("home")} aria-label="Maranatha Connect home">
        <span className="brand-mark"><BookOpen size={22} /></span>
        <span><strong>Maranatha</strong><small>CONNECT</small></span>
      </a>
      <div className="top-actions">
        <span className="status"><span className="status-dot" />{language === "es" ? "Portal de bienvenida" : "Welcome portal"}</span>
        <button className="language" onClick={() => setLanguage(language === "es" ? "en" : "es")}><Globe2 size={16}/>{language.toUpperCase()}</button>
      </div>
    </header>

    <section className="hero">
      <div className="hero-glow" />
      <div className="hero-content">
        <div className="eyebrow"><span />{t.eyebrow}</div>
        <h1>{section === "home" ? t.title : section === "church" ? t.church : t.school}</h1>
        <p>{section === "home" ? t.subtitle : section === "church" ? t.churchText : t.schoolText}</p>
        {section !== "home" && <button className="back-link" onClick={() => setSection("home")}>← {language === "es" ? "Volver al inicio" : "Back to home"}</button>}
        <div className="hero-line"><span/><span/><span/></div>
      </div>
      <div className="hero-symbol"><BookOpen size={74} strokeWidth={1.1}/></div>
    </section>

    {section === "home" ? <>
      <section className="section-intro">
        <div><span className="section-kicker">{t.choose}</span><h2>{language === "es" ? "Todo Maranatha, conectado." : "All of Maranatha, connected."}</h2></div>
        <p>{t.tagline}</p>
      </section>
      <section className="portal-grid">
        <article className="portal-card church-card">
          <div className="card-icon"><Church size={27}/></div>
          <span className="card-label">{language === "es" ? "FE · SERVICIO · COMUNIDAD" : "FAITH · SERVICE · COMMUNITY"}</span>
          <h3>{t.church}</h3><p>{t.churchText}</p>
          <button className="card-link" onClick={() => setSection("church")}>{t.enter}<span>↗</span></button>
          <div className="card-watermark"><HeartHandshake size={100}/></div>
        </article>
        <article className="portal-card school-card">
          <div className="card-icon"><GraduationCap size={29}/></div>
          <span className="card-label">{language === "es" ? "ESTUDIO · CRECIMIENTO · LLAMADO" : "STUDY · GROWTH · CALLING"}</span>
          <h3>{t.school}</h3><p>{t.schoolText}</p>
          <button className="card-link" onClick={() => setSection("school")}>{t.enter}<span>↗</span></button>
          <div className="card-watermark"><BookOpen size={100}/></div>
        </article>
      </section>
      <section className="vision-panel">
        <div className="vision-icon"><HeartHandshake size={25}/></div>
        <div className="vision-copy"><span>{t.vision}</span><h3>{t.quick}</h3><p>{t.quickText}</p></div>
        <div className="feature-list">
          <div><CalendarDays size={17}/>{t.calendar}</div>
          <div><Library size={17}/>{t.library}</div>
          <div><MessageCircle size={17}/>{t.communication}</div>
        </div>
      </section>
    </> : <section className="coming-panel">
      <div className="coming-icon">{section === "church" ? <Church size={34}/> : <GraduationCap size={36}/>}</div>
      <span className="section-kicker">{language === "es" ? "PRÓXIMAMENTE" : "COMING NEXT"}</span>
      <h2>{language === "es" ? "Estamos preparando este espacio." : "We're preparing this space."}</h2>
      <p>{t.notice}</p>
      <div className="coming-features"><span><Users size={16}/>{language === "es" ? "Comunidad" : "Community"}</span><span><ShieldCheck size={16}/>{t.secure}</span></div>
    </section>}

    <footer><span className="footer-brand"><BookOpen size={16}/> MARANATHA CONNECT</span><span>{t.footer}</span></footer>
  </main>;
}
