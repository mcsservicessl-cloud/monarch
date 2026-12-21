import { useEffect, useState } from "react";
import { SectionImage } from "./HomeSections.jsx";
import QuotationForm from "./QuotationForm.jsx";
import "./WeddingsEventsPage.css";
import weddingsHeaderImage from "./assets/wedding&eventsheader.jpg";
import patternImage from "./assets/pattern.png";
import brandingIcon from "./assets/branding-icon-monarch.svg";
import grandBallroomImage1 from "./assets/1imgwegrandballroom.jpg";
import grandBallroomImage2 from "./assets/2imgwegrandballroom.jpg";
import grandBallroomImage3 from "./assets/3imgwegrandballroom.jpg";
import grandBallroomImage4 from "./assets/4imgwegrandballroom.jpg";
import tuscanyBallroomImage1 from "./assets/1imgwetuscanyballroom.png";
import tuscanyBallroomImage2 from "./assets/2imgwetuscanyballroom.png";
import tuscanyBallroomImage3 from "./assets/3imgwetuscanyballroom.png";
import royalBallroomImage1 from "./assets/1imgweroyalballroom.jpg";
import royalBallroomImage2 from "./assets/2imgweroyalballroom.jpg";
import royalBallroomImage3 from "./assets/3imgweroyalballroom.jpg";

const grandBallroomImages = [
  grandBallroomImage1,
  grandBallroomImage2,
  grandBallroomImage3,
  grandBallroomImage4,
];

const venues = [
  {
    id: "grand",
    title: "The Grand Ballroom",
    subtitle: "Where Dreams Come True",
    images: grandBallroomImages,
    alt: "The Grand Ballroom set for a wedding reception",
    description:
      "Step into a world of splendor at the Grand Ballroom, the most magnificent venue at Grand Monarch. Located on Level 2, this expansive hall effortlessly blends luxury and versatility, accommodating up to 350 guests in grand banquet style. Glimmering chandeliers, elegant interiors, and customizable lighting set the stage for weddings, gala dinners, and glamorous parties. Whether you’re exchanging vows under shimmering lights or hosting an elegant soirée, the Grand Ballroom transforms every event into a timeless memory.",
    features: [
      { title: "Capacity", details: <>350 Guests<br />(Banquet Style)</> },
      { title: "Ideal for", details: <>Weddings, Conferences and events,<br />Social Events</> },
      { title: "Highlights", details: <>Elegant Décor, Spacious layout,<br />customizable lighting</> },
    ],
  },
  {
    id: "tuscany",
    title: "The Tuscany Ballroom",
    subtitle: "A Majestic Experience",
    images: [tuscanyBallroomImage1, tuscanyBallroomImage2, tuscanyBallroomImage3],
    alt: "The Tuscany Ballroom prepared for a celebration",
    description:
      "Nestled on Level 1, the Tuscany Ballroom is a harmonious blend of style and function. With a seating capacity of up to 250 guests, this sophisticated space is ideal for weddings, corporate gatherings, seminars, and milestone events. Inspired by timeless European charm, Tuscany offers a warm, professional ambiance enhanced by modern amenities and ambient lighting. Whether it’s a romantic celebration or a strategic business affair, the Tuscany Ballroom delivers a seamless and memorable experience in a setting that speaks of quiet grandeur.",
    features: [
      { title: "Capacity", details: <>250 Guests<br />(Banquet Style)</> },
      { title: "Ideal for", details: <>Weddings, Conferences and events,<br />Social Events</> },
      { title: "Highlights", details: <>Modern sophistication with<br />technical capabilities</> },
    ],
  },
  {
    id: "royal",
    title: "The Royal Ballroom",
    subtitle: "A King’s Experience",
    images: [royalBallroomImage1, royalBallroomImage2, royalBallroomImage3],
    alt: "The Royal Ballroom with an elegant buffet arrangement",
    description:
      "Charming and refined, the Royal Ballroom is the perfect venue for life’s more personal celebrations. With a capacity of up to 150 guests, this elegant space is designed for birthdays, anniversaries, farewell parties, and exclusive events. Though modest in size, the Royal Ballroom exudes a regal ambiance with tasteful décor, warm lighting, and impeccable service. It’s where intimate gatherings are transformed into unforgettable experiences, wrapped in comfort and class.",
    features: [
      { title: "Capacity", details: <>150 Guests<br />(Banquet Style)</> },
      { title: "Ideal for", details: <>Weddings, Conferences and events,<br />Social Events</> },
      { title: "Highlights", details: <>Cozy elegance with complete<br />event support</> },
    ],
  },
];

function BallroomSlider({ images, title }) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timerId;
    const updateTimer = () => {
      window.clearInterval(timerId);
      if (!motionPreference.matches && images.length > 1) {
        timerId = window.setInterval(() => {
          setActiveSlide((current) => (current + 1) % images.length);
        }, 5000);
      }
    };
    updateTimer();
    motionPreference.addEventListener("change", updateTimer);
    return () => {
      window.clearInterval(timerId);
      motionPreference.removeEventListener("change", updateTimer);
    };
  }, [images.length]);

  return (
    <div
      className="weddings-venue-slider"
      role="region"
      aria-label={`${title} photos`}
      aria-roledescription="carousel"
    >
      {images.map((image, index) => (
        <SectionImage
          className={`weddings-venue-photo${index === activeSlide ? " is-active" : ""}`}
          src={image}
          alt={`${title}, photo ${index + 1} of ${images.length}`}
          aria-hidden={index !== activeSlide}
          key={image}
        />
      ))}
    </div>
  );
}

function OrnamentBand() {
  return (
    <div className="weddings-ornament-band" aria-hidden="true">
      <img src={patternImage} alt="" />
    </div>
  );
}

export default function WeddingsEventsPage() {
  return (
    <div className="weddings-page">
      <section className="weddings-page-header" aria-label="Weddings and events banner">
        <SectionImage
          className="weddings-page-banner-image"
          src={weddingsHeaderImage}
          alt="Grand Monarch ballroom elegantly arranged for a wedding"
        />
      </section>
      <OrnamentBand />

      <section className="weddings-page-intro">
        <h1>Celebrate in Style at<br />Grand Monarch</h1>
        <p>
          Step into a world of elegance where every celebration is elevated to a
          grand affair. Whether you’re planning the wedding of a lifetime, marking
          a personal milestone, or hosting a distinguished corporate event, Grand
          Monarch offers the perfect setting to bring your vision to life.
        </p>
        <p>
          Our versatile ballrooms are thoughtfully designed to adapt to your needs,
          from intimate gatherings to large-scale galas. With luxurious
          interiors, customizable décor, and cutting-edge event technology, every
          detail works in harmony to create an atmosphere that is both impressive
          and inviting.
        </p>
        <p>
          At Grand Monarch, we understand that every event tells a story. That’s
          why our dedicated team is here to ensure yours is unforgettable, with
          seamless service, personalized planning, and a commitment to excellence
          from start to finish.
        </p>
        <p>Celebrate with confidence. Celebrate in style. Celebrate at Grand Monarch.</p>
      </section>

      <section className="weddings-venue-list" id="venue-list" aria-label="Our event venues">
        {venues.map((venue, index) => (
          <article
            id={`${venue.id}-ballroom`}
            className={`weddings-venue-row${index % 2 === 1 ? " is-reverse" : ""}${venue.images ? " has-slider" : ""}`}
            key={venue.id}
          >
            <div className="weddings-venue-image">
              {venue.images ? (
                <BallroomSlider images={venue.images} title={venue.title} />
              ) : (
                <SectionImage
                  className="weddings-venue-photo"
                  src={venue.image}
                  alt={venue.alt}
                />
              )}
            </div>
            <div className="weddings-venue-copy">
              <h2>
                {venue.title}<br />
                {venue.id === "tuscany" ? (
                  <span className="weddings-tuscany-subtitle">
                    <span>{venue.subtitle}</span>
                    <img className="weddings-title-icon" src={brandingIcon} alt="" aria-hidden="true" />
                  </span>
                ) : venue.subtitle}
              </h2>
              <p>{venue.description}</p>
              <div className="weddings-features">
                {venue.features.map((feature) => (
                  <div className="weddings-feature" key={feature.title}>
                    <img className="weddings-feature-icon" src={brandingIcon} alt="" aria-hidden="true" />
                    <strong>{feature.title}</strong>
                    <span>{feature.details}</span>
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>

      <QuotationForm />

      <a className="weddings-floating-contact" href="tel:+94112776611" aria-label="Call Grand Monarch">
        <span>Contact us</span><b aria-hidden="true">☎</b>
      </a>
    </div>
  );
}
