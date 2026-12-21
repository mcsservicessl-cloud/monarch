import { useEffect, useState } from "react";
import { SectionImage } from "./HomeSections.jsx";
import "./PatisseriePage.css";
import patisserieHero from "./assets/patisserie-herojpg.jpg";
import patisserieSlide1 from "./assets/patsl1.jpg";
import patisserieSlide2 from "./assets/patsl2.jpg";
import patisserieSlide3 from "./assets/patsl3.jpg";

const patisserieSlides = [patisserieSlide1, patisserieSlide2, patisserieSlide3];

const selection = [
  "Freshly prepared savories and handcrafted pastries",
  "Exquisite cakes and sweet creations",
  "Perfect treats for breakfast, lunch, or evening indulgence",
];

export default function PatisseriePage() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timerId;
    const updateTimer = () => {
      window.clearInterval(timerId);
      if (!motionPreference.matches) {
        timerId = window.setInterval(() => {
          setActiveSlide((current) => (current + 1) % patisserieSlides.length);
        }, 5000);
      }
    };
    updateTimer();
    motionPreference.addEventListener("change", updateTimer);
    return () => {
      window.clearInterval(timerId);
      motionPreference.removeEventListener("change", updateTimer);
    };
  }, []);

  return (
    <div className="patisserie-page">
      <section className="patisserie-banner" aria-label="Grand Monarch Patisserie banner">
        <SectionImage
          className="patisserie-banner-image"
          src={patisserieHero}
          alt="Grand Monarch Patisserie"
        />
      </section>

      <section className="patisserie-main" id="patisserie-intro">
        <div className="patisserie-content">
          <h1>A Delightful Escape for<br />Every Craving</h1>
          <p>
            Just steps away from the hotel, our charming patisserie welcomes
            you to experience a world of fresh flavors, irresistible aromas,
            and handcrafted delights. Whether you’re looking for a quick bite,
            a relaxing coffee break, or a sweet indulgence, our warm and
            inviting space is the perfect destination at any time of the day.
          </p>

          <h2>Discover Our Delicious Selection:</h2>
          <ul className="patisserie-list">
            {selection.map((item) => <li key={item}>{item}</li>)}
          </ul>

          <p>
            Conveniently located with ample parking facilities, our patisserie
            offers quick and easy access for dine-in guests and visitors alike.
          </p>
          <p>Visit us today and treat yourself to something special.</p>

          <div className="patisserie-contact">
            <p>For inquiries and orders:</p>
            <a className="patisserie-phone" href="tel:+94114330144">
              <span aria-hidden="true">☎</span>0114 330 144
            </a>
          </div>
        </div>

        <div className="patisserie-image" role="region" aria-label="Grand Monarch Patisserie photos" aria-roledescription="carousel">
          {patisserieSlides.map((image, index) => (
            <SectionImage
              className={`patisserie-interior-image${index === activeSlide ? " is-active" : ""}`}
              src={image}
              alt={`Grand Monarch Patisserie, photo ${index + 1} of ${patisserieSlides.length}`}
              aria-hidden={index !== activeSlide}
              key={image}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
