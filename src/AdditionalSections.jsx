import { useCallback, useEffect, useRef, useState } from "react";
import { SectionImage } from "./HomeSections.jsx";
import "./AdditionalSections.css";
import dynastyHomeImage1 from "./assets/dynasty-home1.jpg";
import dynastyHomeImage2 from "./assets/dynasty-home2.jpg";
import dynastyHomeImage3 from "./assets/dynasty-home3.jpg";
import dynastyHomeImage4 from "./assets/dynasty-home4.jpg";
import dynastyLogo from "./assets/dynastylogo.png";
import cateringHomeImage1 from "./assets/catering-home1.jpg";
import cateringHomeImage2 from "./assets/catering-home2.jpg";
import cateringHomeImage3 from "./assets/catering-home3.jpg";
import cateringHomeImage4 from "./assets/catering-home4.jpg";
import monarchLogo from "./assets/monarchlogo.png";
import patternImage from "./assets/pattern.png";
import dynastyPatternImage from "./assets/dynasty-pattern.png";
import brandingIcon from "./assets/branding-icon-monarch.svg";

const siteHref = (path = "") => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const diningSlides = [
  {
    src: dynastyHomeImage1,
    alt: "Dynasty restaurant featured image 1",
  },
  {
    src: dynastyHomeImage2,
    alt: "Dynasty restaurant featured image 2",
  },
  {
    src: dynastyHomeImage3,
    alt: "Dynasty restaurant featured image 3",
  },
  {
    src: dynastyHomeImage4,
    alt: "Dynasty restaurant featured image 4",
  },
];

const cateringSlides = [
  { src: cateringHomeImage1, alt: "Grand Monarch catering featured image 1" },
  { src: cateringHomeImage2, alt: "Grand Monarch catering featured image 2" },
  { src: cateringHomeImage3, alt: "Grand Monarch catering featured image 3" },
  { src: cateringHomeImage4, alt: "Grand Monarch catering featured image 4" },
];

const galleryImages = Object.entries(
  import.meta.glob("./assets/home-gal*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}", {
    eager: true,
    import: "default",
    query: "?url",
  }),
)
  .sort(([first], [second]) => first.localeCompare(second, undefined, { numeric: true }))
  .map(([, src], index) => ({
    src,
    alt: `Grand Monarch gallery photo ${index + 1}`,
  }));

function GalleryTile({ image, index, isLoaded, onLoad, onError, onOpen }) {
  const [isMissing, setIsMissing] = useState(false);

  if (isMissing) {
    return (
      <div className="dynasty-gallery-item dynasty-gallery-placeholder" role="img" aria-label={`${image.alt}; photo not added yet`}>
        <span>{image.alt}</span>
        <small>Photo coming soon</small>
      </div>
    );
  }

  return (
    <button
      className="dynasty-gallery-item"
      type="button"
      aria-label={`View gallery image ${index + 1}: ${image.alt}`}
      disabled={!isLoaded}
      onClick={() => onOpen(index)}
    >
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        onLoad={() => onLoad(index)}
        onError={() => {
          setIsMissing(true);
          onError(index);
        }}
      />
    </button>
  );
}

export default function AdditionalHomeSections({ onNavigate }) {
  const [activeDiningSlide, setActiveDiningSlide] = useState(0);
  const [activeCateringSlide, setActiveCateringSlide] = useState(0);
  const [loadedGalleryIndices, setLoadedGalleryIndices] = useState([]);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(null);
  const closeButtonRef = useRef(null);
  const isGalleryOpen = activeGalleryIndex !== null;

  useEffect(() => {
    if (diningSlides.length < 2) return undefined;

    const intervalId = window.setInterval(() => {
      setActiveDiningSlide((current) => (current + 1) % diningSlides.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (cateringSlides.length < 2) return undefined;

    const intervalId = window.setInterval(() => {
      setActiveCateringSlide((current) => (current + 1) % cateringSlides.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, []);

  const moveGallery = useCallback((direction) => {
    setActiveGalleryIndex((current) => {
      if (current === null || loadedGalleryIndices.length === 0) return current;
      const currentPosition = loadedGalleryIndices.indexOf(current);
      const nextPosition =
        (currentPosition + direction + loadedGalleryIndices.length) %
        loadedGalleryIndices.length;
      return loadedGalleryIndices[nextPosition];
    });
  }, [loadedGalleryIndices]);

  useEffect(() => {
    if (!isGalleryOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isGalleryOpen]);

  useEffect(() => {
    if (!isGalleryOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setActiveGalleryIndex(null);
      if (event.key === "ArrowLeft") moveGallery(-1);
      if (event.key === "ArrowRight") moveGallery(1);
    };

    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeGalleryIndex, isGalleryOpen, moveGallery]);

  const activeGalleryImage =
    activeGalleryIndex === null ? null : galleryImages[activeGalleryIndex];

  return (
    <div className="additional-home-sections">
      <section className="dynasty-dining" id="dining" aria-labelledby="dining-heading">
        <div className="dynasty-dining-inner">
          <div className="dynasty-dining-copy">
            <a className="dynasty-brand" href="#dining" aria-label="Dynasty Wine and Dine">
              <img className="dynasty-brand-logo" src={dynastyLogo} alt="Dynasty Wine & Dine" />
            </a>
            <h2 id="dining-heading">Savor the legacy of taste</h2>
            <p>
              At the heart of our culinary offering lies the Dynasty Fusion
              Restaurant, where international flavors come alive. Indulge in
              masterfully crafted Chinese, Indian, and Continental cuisine,
              prepared by experienced chefs who promise a truly memorable dining
              experience.
            </p>
            <a
              className="dynasty-button dynasty-button-orange"
              href={siteHref("dynasty")}
              onClick={(event) => onNavigate?.(event, siteHref("dynasty"))}
            >
              Dine with us
            </a>
          </div>

          <div className="dynasty-dining-visual">
            <div className="dynasty-dining-slides" role="group" aria-label="Featured Dynasty dishes" aria-roledescription="carousel" aria-live="polite">
              {diningSlides.map((slide, index) => (
                <SectionImage
                  className={`dynasty-dining-slide${index === activeDiningSlide ? " is-active" : ""}`}
                  key={slide.src}
                  src={slide.src}
                  alt={slide.alt}
                  aria-hidden={index !== activeDiningSlide}
                />
              ))}
            </div>
            <div className="dynasty-dining-dots" aria-label="Choose featured image">
              {diningSlides.map((slide, index) => (
                <button
                  className={`dynasty-dining-dot${index === activeDiningSlide ? " is-active" : ""}`}
                  type="button"
                  aria-label={`Show featured image ${index + 1}`}
                  aria-pressed={index === activeDiningSlide}
                  onClick={() => setActiveDiningSlide(index)}
                  key={slide.src}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="dynasty-catering dynasty-section-pad" id="catering" aria-labelledby="catering-heading">
        <div className="dynasty-catering-inner">
          <div className="dynasty-catering-image">
            <div className="dynasty-catering-slides" role="group" aria-label="Grand Monarch catering photos" aria-roledescription="carousel" aria-live="polite">
              {cateringSlides.map((slide, index) => (
                <SectionImage
                  className={`dynasty-catering-slide${index === activeCateringSlide ? " is-active" : ""}`}
                  key={slide.src}
                  src={slide.src}
                  alt={slide.alt}
                  aria-hidden={index !== activeCateringSlide}
                />
              ))}
            </div>
          </div>
          <div className="dynasty-catering-copy">
            <h2 id="catering-heading">Exceptional Outdoor Catering for Every Celebration</h2>
            <p>
              From intimate home functions to grand celebrations, Grand Monarch
              Outdoor Catering brings exceptional cuisine and professional
              hospitality directly to your chosen venue. Whether you are hosting
              family gatherings, birthday parties, weddings, corporate events,
              anniversaries, or special celebrations, our team is dedicated to
              creating memorable dining experiences with carefully crafted menus
              and seamless service tailored to your event needs.
            </p>
            <p className="dynasty-contact-details">
              <strong>Get more details:</strong><br />
              074 411 5689 | 077 012 2334
            </p>
          </div>
        </div>
      </section>

      <section className="dynasty-gallery-section" id="gallery" aria-labelledby="gallery-heading">
        <div className="dynasty-gallery-heading">
          <h2 id="gallery-heading">Image Gallery <img className="dynasty-gallery-heading-icon" src={brandingIcon} alt="" aria-hidden="true" /></h2>
        </div>
        <div className="dynasty-gallery-grid">
          {galleryImages.map((image, index) => (
            <GalleryTile
              key={image.src}
              image={image}
              index={index}
              isLoaded={loadedGalleryIndices.includes(index)}
              onLoad={(loadedIndex) =>
                setLoadedGalleryIndices((current) =>
                  current.includes(loadedIndex) ? current : [...current, loadedIndex],
                )
              }
              onError={(failedIndex) =>
                setLoadedGalleryIndices((current) =>
                  current.filter((loadedIndex) => loadedIndex !== failedIndex),
                )
              }
              onOpen={setActiveGalleryIndex}
            />
          ))}
        </div>

        <div
          className="dynasty-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
          hidden={!isGalleryOpen}
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveGalleryIndex(null);
          }}
        >
          <button
            className="dynasty-lightbox-close"
            type="button"
            aria-label="Close image"
            onClick={() => setActiveGalleryIndex(null)}
            ref={closeButtonRef}
          >
            ×
          </button>
          {loadedGalleryIndices.length > 1 && (
            <button
              className="dynasty-lightbox-prev"
              type="button"
              aria-label="Previous image"
              onClick={() => moveGallery(-1)}
            >
              ‹
            </button>
          )}
          {activeGalleryImage && (
            <img src={activeGalleryImage.src} alt={activeGalleryImage.alt} />
          )}
          {loadedGalleryIndices.length > 1 && (
            <button
              className="dynasty-lightbox-next"
              type="button"
              aria-label="Next image"
              onClick={() => moveGallery(1)}
            >
              ›
            </button>
          )}
        </div>
      </section>

      <a className="dynasty-floating-contact" href="tel:+94112776611" aria-label="Call Grand Monarch">
        <span>Contact us</span><b aria-hidden="true">☎</b>
      </a>
    </div>
  );
}

export function SiteFooter({ isWeddingsPage = false, isDynastyPage = false, isPatisseriePage = false, isContactPage = false, isAboutPage = false, onNavigate }) {
  const isHomePage = !isWeddingsPage && !isDynastyPage && !isPatisseriePage && !isContactPage && !isAboutPage;
  const quickLinks = [
    { label: "Home", href: siteHref("#home") },
    { label: "The Venue", href: siteHref("weddings-events#venue-list") },
    { label: "Weddings and Events", href: siteHref("weddings-events") },
    { label: "Fine Dining and Patisserie", href: siteHref("patisserie") },
    { label: "Contact Us", href: siteHref("contact-us") },
    { label: "About Us", href: siteHref("about-us") },
  ];

  return (
    <footer className={`dynasty-footer${isHomePage ? " is-homepage" : ""}`} id="contact">
      <div className={`dynasty-footer-art${isDynastyPage ? " dynasty-footer-art--dynasty" : ""}`} aria-hidden="true">
        <img src={isDynastyPage ? dynastyPatternImage : patternImage} alt="" />
      </div>

      <div className="dynasty-footer-content">
        <div className="dynasty-footer-about">
          <a className="dynasty-footer-logo" href={siteHref("#home")} onClick={(event) => onNavigate?.(event, siteHref("#home"))} aria-label="Grand Monarch home">
            <img className="dynasty-footer-logo-image" src={monarchLogo} alt="Grand Monarch" />
          </a>
          <p>
            A distinguished five-story venue, Grand Monarch is home to three
            exquisitely designed banquet halls that span across three levels,
            accommodating up to 700 guests in timeless elegance. Each hall is
            adorned with majestic chandeliers and ambient lighting that can be
            tailored to create the perfect atmosphere for your dream celebration.
          </p>
        </div>

        <div className="dynasty-footer-links">
          <h3>Quick Links</h3>
          {quickLinks.map((link) => (
            <a href={link.href} onClick={(event) => onNavigate?.(event, link.href)} key={link.label}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="dynasty-footer-contact">
          <h3>Contact Details</h3>
          <p><span aria-hidden="true">⌖</span> Address - 527/7 Borella Road, Thalawathugoda</p>
          <p><span aria-hidden="true">✆</span> (+94) 112 776 611</p>
          <p><span aria-hidden="true">✆</span> 0744 115 689 / 0770 122 334 / 0770 122 335</p>
          <p><span aria-hidden="true">✉</span> <a href="mailto:info@grandmonarch.lk">info@grandmonarch.lk</a></p>
          <div className="dynasty-socials">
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
          </div>
        </div>
      </div>

      <p className="dynasty-copyright">
        All rights reserved Grand Monarch (Pvt) Ltd © 2025. Powered by Miracle
      </p>
    </footer>
  );
}
