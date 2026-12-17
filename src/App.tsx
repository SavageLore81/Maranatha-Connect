import { useState } from "react";
import churchLogo from "./assets/church-logo.png";
import instituteMainLogo from "./assets/institute-logo.png";
import instituteSecondaryLogo from "./assets/institute-secondary.jpg";
import {
  BookOpen,
  CalendarDays,
  Church,
  Globe2,
  GraduationCap,
  HeartHandshake,
  Library,
  Menu,
  MessageCircle,
  ShieldCheck,
  Users,
  X,
  ArrowRight
} from "lucide-react";

type Language = "es" | "en";
type Section = "home" | "church" | "school";

const copy = {
  es: {
    home: "Inicio",
    church: "Iglesia",
    school: "Instituto Bíblico",
    about: "Acerca de",
    events: "Eventos",
    login: "Iniciar sesión",
    eyebrow: "UNA FAMILIA · UNA MISIÓN · UN LUGAR",
    title: "Bienvenido a Maranatha Connect",
    subtitle: "Conectando la iglesia, la formación bíblica y nuestra comunidad.",
    choose: "NUESTRA COMUNIDAD",
    heading: "Todo Maranatha, conectado.",
    tagline: "Dos áreas, una misma misión.",
    churchText: "Un lugar para crecer en la fe, compartir en comunidad y servir juntos.",
    schoolText: "Formación bíblica para crecer en conocimiento, fe y propósito.",
    explore: "Explorar sección",
    vision: "NUESTRA VISIÓN",
    visionTitle: "Un espacio para crecer juntos",
    visionText: "Estamos construyendo un hogar digital donde la fe, el aprendizaje y la comunidad se encuentran.",
    calendar: "Calendario",
    library: "Biblioteca",
    communication: "Comunicación",
    public: "Acceso público",
    publicText: "Conoce nuestra iglesia y comunidad.",
    footer: "Instituto Bíblico Maranatha · Una familia, una misión.",
    back: "Volver al inicio",
    coming: "Estamos preparando este espacio.",
    notice: "Próximamente encontrarás aquí información, recursos y servicios de nuestra comunidad.",
    community: "Comunidad",
    secure: "Acceso seguro"
  },
  en: {
    home: "Home",
    church: "Church",
    school: "Bible Institute",
    about: "About",
    events: "Events",
    login: "Sign In",
    eyebrow: "ONE FAMILY · ONE MISSION · ONE PLACE",
    title: "Welcome to Maranatha Connect",
    subtitle: "Connecting the church, biblical education, and our community.",
    choose: "OUR COMMUNITY",
    heading: "All of Maranatha, connected.",
    tagline: "Two areas, one shared mission.",
    churchText: "A place to grow in faith, share in community, and serve together.",
    schoolText: "Biblical education to grow in knowledge, faith, and purpose.",
    explore: "Explore section",
    vision: "OUR VISION",
    visionTitle: "A place to grow together",
    visionText: "We're building a digital home where faith, learning, and community come together.",
    calendar: "Calendar",
    library: "Library",
    communication: "Communication",
    public: "Public access",
    publicText: "Discover our church and community.",
    footer: "Instituto Bíblico Maranatha · One family, one mission.",
    back: "Back to home",
    coming: "We're preparing this space.",
    notice: "You'll soon find information, resources, and community services here.",
    community: "Community",
    secure: "Secure access"
  }
};

export default function App() {
  const [language, setLanguage] = useState<Language>("es");
  const [section, setSection] = useState<Section>("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const t = copy[language];

  const navigate = (target: Section) => {
    setSection(target);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={() => navigate("home")} aria-label="Maranatha Connect home">
          <span className="brand-mark"><BookOpen size={23} /></span>
          <span className="brand-name">
            <strong>Maranatha</strong>
            <small>CONNECT</small>
          </span>
        </button>

        <button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`}>
          <button onClick={() => navigate("home")}>{t.home}</button>
          <button onClick={() => navigate("church")}>{t.church}</button>
          <button onClick={() => navigate("school")}>{t.school}</button>
          <a href="#about" onClick={() => setMenuOpen(false)}>{t.about}</a>
          <a href="#events" onClick={() => setMenuOpen(false)}>{t.events}</a>
        </nav>

        <div className="top-actions">
          <button className="language" onClick={() => setLanguage(language === "es" ? "en" : "es")}>
            <Globe2 size={16} /> {language.toUpperCase()}
          </button>
          <button className="login-button">{t.login}</button>
        </div>
      </header>

      {section === "home" ? (
        <>
          <section className="hero">
            <div className="hero-glow" />
            <div className="hero-content">
              <div className="eyebrow"><span />{t.eyebrow}</div>
              <h1>{t.title}</h1>
              <p>{t.subtitle}</p>
              <div className="hero-line"><span /><span /><span /></div>
            </div>
            <div className="hero-logo">
              <img src={churchLogo} alt="Maranatha Church" />
            </div>
          </section>

          <section className="section-intro">
            <div>
              <span className="section-kicker">{t.choose}</span>
              <h2>{t.heading}</h2>
            </div>
            <p>{t.tagline}</p>
          </section>

          <section className="portal-grid">
            <article className="portal-card church-card">
              <div className="portal-logo church-logo">
                <img src={churchLogo} alt="Church logo" />
              </div>
              <span className="card-label">FAITH · SERVICE · COMMUNITY</span>
              <h3>{t.church}</h3>
              <p>{t.churchText}</p>
              <button className="card-link" onClick={() => navigate("church")}>
                {t.explore}<ArrowRight size={17} />
              </button>
            </article>

            <article className="portal-card school-card">
              <div className="portal-logo institute-logo">
                <img src={instituteMainLogo} alt="Bible Institute logo" />
              </div>
              <span className="card-label">STUDY · GROWTH · CALLING</span>
              <h3>{t.school}</h3>
              <p>{t.schoolText}</p>
              <button className="card-link" onClick={() => navigate("school")}>
                {t.explore}<ArrowRight size={17} />
              </button>
            </article>
          </section>

          <section className="vision-panel" id="about">
            <div className="vision-icon"><HeartHandshake size={26} /></div>
            <div className="vision-copy">
              <span>{t.vision}</span>
              <h3>{t.visionTitle}</h3>
              <p>{t.visionText}</p>
            </div>
            <div className="feature-list">
              <div><CalendarDays size={17} />{t.calendar}</div>
              <div><Library size={17} />{t.library}</div>
              <div><MessageCircle size={17} />{t.communication}</div>
            </div>
          </section>
        </>
      ) : (
        <section className={`section-page ${section === "church" ? "church-page" : "school-page"}`}>
          <div className="section-page-logo">
            <img
              src={section === "church"
                ? "/Maranatha-Connect/assets/church-logo.jpg"
                : "/Maranatha-Connect/assets/institute-main-bible.jpg"}
              alt={section === "church" ? "Church logo" : "Bible Institute logo"}
            />
          </div>
          <span className="section-kicker">{section === "church" ? t.public : t.secure}</span>
          <h1>{section === "church" ? t.church : t.school}</h1>
          <p>{section === "church" ? t.churchText : t.schoolText}</p>
          <div className="section-page-note">
            {section === "church" ? <Church size={22} /> : <GraduationCap size={24} />}
            <span>{section === "church" ? t.publicText : t.notice}</span>
          </div>
          <button className="back-link" onClick={() => navigate("home")}>← {t.back}</button>
        </section>
      )}

      <footer>
        <span className="footer-brand"><BookOpen size={16} /> MARANATHA CONNECT</span>
        <span>{t.footer}</span>
        <img className="footer-secondary-logo" src="/Maranatha-Connect/assets/institute-secondary.jpg" alt="Maranatha Bible Institute secondary logo" />
      </footer>
    </main>
  );
}