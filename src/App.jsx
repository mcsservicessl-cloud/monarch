import { useEffect, useRef, useState } from "react";
import HomeSections from "./HomeSections.jsx";
import AdditionalHomeSections, { SiteFooter } from "./AdditionalSections.jsx";
import WeddingsEventsPage from "./WeddingsEventsPage.jsx";
import DynastyPage from "./DynastyPage.jsx";
import PatisseriePage from "./PatisseriePage.jsx";
import ContactPage from "./ContactPage.jsx";
import AboutPage from "./AboutPage.jsx";
import useScrollReveal from "./useScrollReveal.js";
import threeSectionHomepageImage from "./assets/3section-homepage.png";
import monarchLogo from "./assets/monarchlogo.png";
import patternImage from "./assets/pattern.png";
import brandingIcon from "./assets/branding-icon-monarch.svg";

const APP_BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, "");
const siteHref = (path = "") => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const pageFromPath = (pathname) => {
  let normalizedPath = pathname.replace(/\/+$/, "") || "/";
  if (
    APP_BASE_PATH &&
    (normalizedPath === APP_BASE_PATH || normalizedPath.startsWith(`${APP_BASE_PATH}/`))
  ) {
    normalizedPath = normalizedPath.slice(APP_BASE_PATH.length) || "/";
  }
  if (normalizedPath === "/weddings-events") return "weddings";
  if (normalizedPath === "/dynasty") return "dynasty";
  if (normalizedPath === "/patisserie") return "patisserie";
  if (normalizedPath === "/contact-us") return "contact";
  if (normalizedPath === "/about-us") return "about";
  return "home";
};

const heroSlides = Object.entries(
  import.meta.glob("./assets/Main-Slider-*.jpg", {
    eager: true,
    import: "default",
    query: "?url",
  }),
)
  .sort(([first], [second]) =>
    first.localeCompare(second, undefined, { numeric: true }),
  )
  .map(([, image]) => image);

export default function App() {
  const navItems = [
    { label: "Home", href: siteHref("#home"), page: "home" },
    { label: "Weddings & Events", href: siteHref("weddings-events"), page: "weddings" },
    { label: "Dynasty", href: siteHref("dynasty"), page: "dynasty" },
    { label: "Patisserie", href: siteHref("patisserie"), page: "patisserie" },
    { label: "About Us", href: siteHref("about-us"), page: "about" },
  ];
  const [routeState, setRouteState] = useState(() => ({
    page: pageFromPath(window.location.pathname),
    hash: window.location.hash,
  }));
  const [activeSlide, setActiveSlide] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);

  useScrollReveal(routeState.page);

  useEffect(() => {
    if (!isMobileMenuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setIsMobileMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const closeOutsideHeader = (event) => {
      if (!headerRef.current?.contains(event.target)) setIsMobileMenuOpen(false);
    };
    const desktopWidth = window.matchMedia("(min-width: 769px)");
    const closeOnDesktop = (event) => {
      if (event.matches) setIsMobileMenuOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutsideHeader);
    desktopWidth.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutsideHeader);
      desktopWidth.removeEventListener("change", closeOnDesktop);
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return undefined;

    const updateHeaderHeight = () => {
      document.documentElement.style.setProperty("--header-height", `${header.getBoundingClientRect().height}px`);
    };
    updateHeaderHeight();
    const observer = new ResizeObserver(updateHeaderHeight);
    observer.observe(header);

    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--header-height");
    };
  }, []);

  useEffect(() => {
    if (heroSlides.length < 2) return undefined;

    const intervalId = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const syncRoute = () => {
      setIsMobileMenuOpen(false);
      setRouteState({
        page: pageFromPath(window.location.pathname),
        hash: window.location.hash,
      });
    };

    window.addEventListener("popstate", syncRoute);
    return () => window.removeEventListener("popstate", syncRoute);
  }, []);

  useEffect(() => {
    document.title = routeState.page === "weddings"
      ? "Weddings & Events | Grand Monarch"
      : routeState.page === "dynasty"
        ? "Dynasty Fusion Restaurant | Grand Monarch"
        : routeState.page === "patisserie"
          ? "Patisserie | Grand Monarch"
        : routeState.page === "contact"
          ? "Contact Us | Grand Monarch"
        : routeState.page === "about"
          ? "About Us | Grand Monarch"
        : "Grand Monarch";

    if (!routeState.hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return undefined;
    }

    const frameId = window.requestAnimationFrame(() => {
      document.querySelector(routeState.hash)?.scrollIntoView({
        behavior: "auto",
        block: "start",
      });
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [routeState]);

  const navigate = (event, href) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }

    event.preventDefault();
    setIsMobileMenuOpen(false);
    const target = new URL(href, window.location.href);
    window.history.pushState({}, "", `${target.pathname}${target.search}${target.hash}`);
    setRouteState({ page: pageFromPath(target.pathname), hash: target.hash });
  };

  const moveSlide = (offset) => {
    setActiveSlide((current) =>
      (current + offset + heroSlides.length) % heroSlides.length,
    );
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Lora:wght@400;500&display=swap');

        .monarch-homepage p,
        .dynasty-footer.is-homepage p {
          text-align: left;
        }

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Lora', serif;
          color: #777;
          background: #fff;
        }

        .monarch-header {
          position: sticky;
          top: 0;
          z-index: 10;
          min-height: 80px;
          height: auto;
          background: #000;
          display: flex;
          justify-content: center;
        }

        .monarch-header-container {
          width: min(var(--page-max-width), calc(100% - 2 * var(--page-gutter)));
          display: flex;
          align-items: center;
          justify-content: space-between;
          column-gap: 24px;
        }

        .monarch-logo {
          width: 110px;
          text-align: center;
        }

        .monarch-logo img {
          width: 90px;
          height: 65px;
          object-fit: contain;
        }

        .monarch-header-right {
          width: 900px;
          max-width: calc(100% - 134px);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
        }

        .monarch-menu-toggle,
        .monarch-mobile-contact {
          display: none;
        }

        .monarch-menu-toggle:focus-visible {
          outline: 2px solid #c9ad6a;
          outline-offset: 4px;
        }

        .monarch-social {
          height: 43px;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 12px;
          color: #fff;
          font-size: 10px;
        }

        .monarch-social a {
          width: 19px;
          height: 19px;
          border-radius: 50%;
          background: #c9ad6a;
          color: #000;
          text-decoration: none;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: Arial, sans-serif;
          font-weight: bold;
        }

        .monarch-social svg {
          display: block;
          width: 13px;
          height: 13px;
          flex-shrink: 0;
        }

        .monarch-nav {
          min-height: 37px;
          padding: 6px 0;
          border-top: 1px solid #c9ad6a;
          display: flex;
          justify-content: flex-end;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px 48px;
        }

        .monarch-nav a {
          color: #fff;
          text-decoration: none;
          font-size: 14px;
          text-transform: uppercase;
          transition: .3s;
          white-space: nowrap;
        }

        .monarch-nav a:hover,
        .monarch-nav a.active {
          color: #c9ad6a;
        }

        .monarch-hero {
          position: relative;
          width: 100%;
          height: 620px;
          overflow: hidden;
          background: #171717;
        }

        .monarch-hero-slide {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          opacity: 0;
          transition: opacity 700ms ease;
        }

        .monarch-hero-slide.is-active {
          opacity: 1;
        }

        .monarch-slider-arrow {
          position: absolute;
          z-index: 1;
          top: 50%;
          width: 42px;
          height: 42px;
          transform: translateY(-50%);
          border: 1px solid rgba(255, 255, 255, 0.65);
          border-radius: 50%;
          background: rgba(0, 0, 0, 0.38);
          color: #fff;
          font-size: 28px;
          line-height: 1;
          cursor: pointer;
        }

        .monarch-slider-arrow:hover {
          background: rgba(0, 0, 0, 0.7);
        }

        .monarch-slider-arrow--prev {
          left: 24px;
        }

        .monarch-slider-arrow--next {
          right: 24px;
        }

        .monarch-decorative-strip {
          width: 100%;
        }

        .monarch-decorative-strip img {
          display: block;
          width: 100%;
          height: auto;
        }

        .monarch-intro {
          width: min(var(--page-max-width), calc(100% - 2 * var(--page-gutter)));
          margin: 75px auto 90px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 55px;
        }

        .monarch-intro h1 {
          font-family: 'Wondershine', Georgia, serif;
          font-size: 46px;
          line-height: 1.02;
          font-weight: 400;
          color: #c9b276;
          margin-top: 5px;
          text-align: left;
        }

        .monarch-intro-title-line {
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .monarch-intro-heading-icon {
          display: block;
          width: 26px;
          height: 29px;
          flex-shrink: 0;
          object-fit: contain;
        }

        .monarch-intro-content p {
          font-size: 17px;
          font-family: 'Adobe Garamond Pro', 'Adobe Garamond Regular', 'Adobe Garamond', Georgia, serif;
          font-weight: 400;
          line-height: 1.7;
          color: #777;
          margin-bottom: 12px;
        }

        .home-page-three-section-image,
        .home-page-three-section-image img {
          display: block;
          width: 100%;
        }

        .home-page-three-section-image img {
          height: auto;
        }

        .monarch-discover-btn {
          display: block;
          width: fit-content;
          margin-left: 0;
          margin-right: auto;
          background: #c9b276;
          color: #fff;
          padding: 9px 20px;
          text-decoration: none;
          font-family: Arial, sans-serif;
          font-size: 13px;
          border-radius: 2px;
          transition: .3s;
        }

        .monarch-discover-btn:hover {
          background: #a98e50;
        }

        @media (max-width: 768px) {
          .monarch-header {
            height: auto;
            padding: 12px 16px;
          }

          .monarch-header-container {
            width: 100%;
            flex-direction: row;
          }

          .monarch-logo {
            margin-bottom: 0;
          }

          .monarch-menu-toggle {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 46px;
            height: 46px;
            flex-shrink: 0;
            border: 1px solid #c9ad6a80;
            border-radius: 5px;
            background: transparent;
            color: #c9ad6a;
            cursor: pointer;
          }

          .monarch-menu-toggle svg {
            width: 25px;
            height: 25px;
          }

          .monarch-header-right {
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            display: none;
            width: 100%;
            max-width: 100%;
            max-height: calc(100dvh - var(--header-height, 89px));
            overflow-y: auto;
            overscroll-behavior: contain;
            padding: 0 16px 12px;
            border-bottom: 1px solid #c9ad6a80;
            background: #000;
            box-shadow: 0 12px 20px #0003;
          }

          .monarch-header.is-menu-open .monarch-header-right {
            display: flex;
            justify-content: flex-start;
          }

          .monarch-social {
            display: none;
          }

          .monarch-nav {
            gap: 0;
            height: auto;
            padding: 8px 0 0;
            flex-direction: column;
            flex-wrap: nowrap;
            align-items: stretch;
            justify-content: flex-start;
          }

          .monarch-nav a {
            display: block;
            font-size: 14px;
            padding: 14px 12px;
            border-radius: 4px;
            text-align: left;
          }

          .monarch-nav a:hover,
          .monarch-nav a:focus-visible {
            background: #c9ad6a1a;
          }

          .monarch-nav a:focus-visible {
            outline: 2px solid #c9ad6a;
            outline-offset: -2px;
          }

          .monarch-hero {
            height: clamp(460px, 125vw, 620px);
          }

          .monarch-intro {
            width: calc(100% - 32px);
            margin: 55px auto;
            grid-template-columns: 1fr;
            gap: 25px;
          }

          .monarch-intro h1 {
            font-size: 42px;
          }

          .monarch-intro-title-line {
            flex-direction: column;
            gap: 16px;
          }
        }

        @media (max-width: 480px) {
          .monarch-nav a {
            font-size: 14px;
          }

          .monarch-slider-arrow {
            width: 36px;
            height: 36px;
          }

          .monarch-slider-arrow--prev {
            left: 12px;
          }

          .monarch-slider-arrow--next {
            right: 12px;
          }

          .monarch-intro {
            margin: 40px auto 55px;
          }

          .monarch-intro h1 {
            font-size: 36px;
          }
        }
      `}</style>

      <header className={`monarch-header${isMobileMenuOpen ? " is-menu-open" : ""}`} ref={headerRef}>
        <div className="monarch-header-container">
          <div className="monarch-logo">
            <img src={monarchLogo} alt="Grand Monarch" />
          </div>

          <button
            className="monarch-menu-toggle"
            type="button"
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="monarch-navigation"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            ref={menuButtonRef}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              {isMobileMenuOpen ? <path d="m6 6 12 12M6 18 18 6" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
            </svg>
          </button>

          <div className="monarch-header-right">
            <div className="monarch-social">
              <span>Stay Connected With Us</span>
              <a href="https://www.facebook.com/grandmonarchsrilanka/" target="_blank" rel="noopener noreferrer" aria-label="Grand Monarch on Facebook (opens in a new tab)" title="Facebook">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 22v-9h3l.5-3h-3V8.5c0-.9.3-1.5 1.5-1.5H17V4.2c-.7-.1-1.5-.2-2.3-.2C12.3 4 11 5.5 11 8.2V10H8v3h3v9h2.5Z" />
                </svg>
              </a>
              <a href="https://www.instagram.com/grandmonarchsl/" target="_blank" rel="noopener noreferrer" aria-label="Grand Monarch on Instagram (opens in a new tab)" title="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href={siteHref("contact-us")} onClick={(event) => navigate(event, siteHref("contact-us"))} aria-label="Contact Us" title="Contact Us"><span aria-hidden="true">☎</span></a>
            </div>

            <nav className="monarch-nav" id="monarch-navigation" aria-label="Main navigation">
              {navItems.map((item) => (
                <a
                  href={item.href}
                  className={item.page === routeState.page ? "active" : ""}
                  key={item.label}
                  onClick={(event) => navigate(event, item.href)}
                >
                  {item.label}
                </a>
              ))}
              <a className={`monarch-mobile-contact${routeState.page === "contact" ? " active" : ""}`} href={siteHref("contact-us")} onClick={(event) => navigate(event, siteHref("contact-us"))}>
                Contact Us
              </a>
            </nav>
          </div>
        </div>
      </header>

      <main className={`site-main${routeState.page === "home" ? " monarch-homepage" : ""}`}>
        {routeState.page === "weddings" ? (
          <WeddingsEventsPage />
        ) : routeState.page === "dynasty" ? (
          <DynastyPage />
        ) : routeState.page === "patisserie" ? (
          <PatisseriePage />
        ) : routeState.page === "contact" ? (
          <ContactPage />
        ) : routeState.page === "about" ? (
          <AboutPage />
        ) : (
          <>
        <section
          className="monarch-hero"
          id="home"
          aria-label="Grand Monarch venue"
          aria-roledescription="carousel"
        >
          {heroSlides.map((image, index) => (
            <img
              className={`monarch-hero-slide${index === activeSlide ? " is-active" : ""}`}
              src={image}
              alt={index === activeSlide ? `Grand Monarch venue slide ${index + 1}` : ""}
              aria-hidden={index !== activeSlide}
              key={image}
            />
          ))}

          {heroSlides.length > 1 && (
            <>
              <button
                className="monarch-slider-arrow monarch-slider-arrow--prev"
                type="button"
                aria-label="Previous slide"
                onClick={() => moveSlide(-1)}
              >
                ‹
              </button>
              <button
                className="monarch-slider-arrow monarch-slider-arrow--next"
                type="button"
                aria-label="Next slide"
                onClick={() => moveSlide(1)}
              >
                ›
              </button>
            </>
          )}
        </section>
        <div className="monarch-decorative-strip" aria-hidden="true">
          <img src={patternImage} alt="" />
        </div>

        <section className="monarch-intro">
          <div>
            <h1>
              Where Elegance Meets
              <br />
              <span className="monarch-intro-title-line">
                Celebration
                <img className="monarch-intro-heading-icon" src={brandingIcon} alt="" aria-hidden="true" />
              </span>
            </h1>
          </div>

          <div className="monarch-intro-content">
            <p>
              Welcome to Grand Monarch, a five-story luxury venue located in
              Thalawathugoda, just minutes from Sri Lanka’s capital,
              Sri Jayewardenepura Kotte. With world-class banquet halls,
              fine dining, private dining spaces, and a delightful patisserie,
              Grand Monarch is your perfect destination for weddings,
              events, and unforgettable culinary experiences.
            </p>

            <a href={siteHref("about-us")} onClick={(event) => navigate(event, siteHref("about-us"))} className="monarch-discover-btn">
              Discover More
            </a>
          </div>
        </section>

        <section className="home-page-three-section-image" aria-label="Grand Monarch venue and ballroom highlights">
          <img
            src={threeSectionHomepageImage}
            alt="Grand Monarch ballroom and interior highlights"
          />
        </section>
        <HomeSections onNavigate={navigate} />
        <AdditionalHomeSections onNavigate={navigate} />
          </>
        )}
      </main>

      <SiteFooter
        onNavigate={navigate}
        isWeddingsPage={routeState.page === "weddings"}
        isDynastyPage={routeState.page === "dynasty"}
        isPatisseriePage={routeState.page === "patisserie"}
        isContactPage={routeState.page === "contact"}
        isAboutPage={routeState.page === "about"}
      />
    </>
  );
}
