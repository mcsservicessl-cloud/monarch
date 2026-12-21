import { useEffect, useState } from "react";
import { SectionImage } from "./HomeSections.jsx";
import "./DynastyPage.css";
import dynastyLogo from "./assets/dynastylogo.png";
import dynastyBanner from "./assets/Dynasty-Banner.jpg";
import whyDineImage1 from "./assets/whydine1.jpg";
import whyDineImage2 from "./assets/whydine2.jpg";
import whyDineImage3 from "./assets/whydine3.jpg";
import privateDiningImage1 from "./assets/privdin1.jpg";
import privateDiningImage2 from "./assets/privdin2.jpg";
import privateDiningImage3 from "./assets/privdin3.jpg";

const whyDineImages = [whyDineImage1, whyDineImage2, whyDineImage3];
const privateDiningImages = [privateDiningImage1, privateDiningImage2, privateDiningImage3];

const reasons = [
  "From spicy to subtle, our menu has something for every taste bud",
  "Whether it’s a cozy dinner for two, a family feast, or a business bite, we’ve got you covered",
  "Great flavors, warm service, and real value. Every visit is worth it",
];

export default function DynastyPage() {
  const [activeWhyDineSlide, setActiveWhyDineSlide] = useState(0);
  const [activePrivateDiningSlide, setActivePrivateDiningSlide] = useState(0);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timerId;
    const updateTimer = () => {
      window.clearInterval(timerId);
      if (!motionPreference.matches) {
        timerId = window.setInterval(() => {
          setActiveWhyDineSlide((current) => (current + 1) % whyDineImages.length);
          setActivePrivateDiningSlide((current) => (current + 1) % privateDiningImages.length);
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
    <div className="dynasty-restaurant-page">
      <section className="dynasty-restaurant-banner" aria-label="Dynasty restaurant banner">
        <SectionImage
          className="dynasty-restaurant-banner-image"
          src={dynastyBanner}
          alt="Dynasty Fusion Restaurant"
        />
      </section>

      <section className="dynasty-restaurant-intro" id="dynasty-intro">
        <div className="dynasty-restaurant-logo">
          <img src={dynastyLogo} alt="Dynasty Wine and Dine" />
        </div>

        <div className="dynasty-restaurant-intro-content">
          <h1>Dynasty Fusion<br />Restaurant</h1>
          <p>
            At Grand Monarch, it’s not just about the venue. It’s about the
            feeling. The quiet confidence of seamless service, the comfort of
            thoughtful design, and the joy of unforgettable memories. This is
            more than a destination. This is your stage, your celebration, your
            story crowned in elegance.
          </p>
          <p>
            At Dynasty, flavor knows no borders. Indulge in an exquisite
            selection of Chinese, Indian, and Continental cuisine, each dish
            masterfully crafted by our talented expatriate chefs who bring the
            authentic essence of their homelands to your table.
          </p>
          <p>
            From bold spices to delicate flavors, every bite at Dynasty tells a
            story. Come for the view. Stay for the taste.
          </p>
        </div>
      </section>

      <section className="dynasty-restaurant-why" aria-labelledby="dynasty-why-heading">
        <div className="dynasty-restaurant-why-content">
          <h2 id="dynasty-why-heading">Why Dine With Us</h2>
          <ul>
            {reasons.map((reason) => <li key={reason}>{reason}</li>)}
          </ul>
          <h3>
            For take-away orders and dining reservations,<br />
            please contact us via:
          </h3>
          <a className="dynasty-restaurant-phone" href="tel:+94112776611">
            0112 776 611&nbsp; | &nbsp;0770 122 336
          </a>
        </div>
        <div className="dynasty-restaurant-why-image" role="region" aria-label="Why dine at Dynasty photos" aria-roledescription="carousel">
          {whyDineImages.map((image, index) => (
            <SectionImage
              className={`dynasty-restaurant-photo dynasty-restaurant-why-slide${index === activeWhyDineSlide ? " is-active" : ""}`}
              src={image}
              alt={`Dynasty dining, photo ${index + 1} of ${whyDineImages.length}`}
              aria-hidden={index !== activeWhyDineSlide}
              key={image}
            />
          ))}
        </div>
      </section>

      <section className="dynasty-restaurant-private" aria-labelledby="private-dining-heading">
        <div className="dynasty-restaurant-private-content">
          <h2 id="private-dining-heading">Private Dining<br />Rooms</h2>
          <p>
            Experience exclusivity with our 12 individual private dining rooms,
            accommodating groups from 10 to 35 guests. Perfect for private
            celebrations, corporate lunches, and personal occasions, each PDR is
            designed for comfort and intimacy.
          </p>
          <a className="dynasty-restaurant-reservation" href="tel:+94770122336">
            For Reservation&nbsp; 0770 122 336 | 0770 122 335
          </a>
        </div>
        <div className="dynasty-restaurant-private-image" role="region" aria-label="Private dining rooms photos" aria-roledescription="carousel">
          {privateDiningImages.map((image, index) => (
            <SectionImage
              className={`dynasty-restaurant-photo dynasty-restaurant-private-slide${index === activePrivateDiningSlide ? " is-active" : ""}`}
              src={image}
              alt={`Grand Monarch private dining room, photo ${index + 1} of ${privateDiningImages.length}`}
              aria-hidden={index !== activePrivateDiningSlide}
              key={image}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
