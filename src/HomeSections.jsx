import { useState } from "react";
import "./HomeSections.css";
import tuscanyHomeImage from "./assets/tuscany-home.jpg";
import grandBallroomHomeImage from "./assets/grandballroom-home.jpg";
import royalBallroomHomeImage from "./assets/royalballroom-home.jpg";
import brandingIcon from "./assets/branding-icon-monarch.svg";

const highlights = [
  {
    id: "events",
    title: <>Wedding and<br />Events</>,
    description: <>3 Elegant Ballrooms for<br />Every Occasion</>,
  },
  {
    id: "restaurant",
    title: <>Dynasty Fusion<br />Restaurant</>,
    description: <>Exquisite<br />global cuisine</>,
  },
  {
    id: "private-dining",
    title: <>12 Private Dining<br />Rooms</>,
    description: <>Intimate Gatherings<br />Redefined</>,
  },
  {
    id: "patisserie",
    title: <>The<br />Patisserie</>,
    description: <>Savory snacks, cakes and homemade<br />ice cream</>,
  },
];

const ballrooms = [
  {
    id: "tuscany",
    name: "Tuscany Ballroom",
    image: tuscanyHomeImage,
    heading: "Where Elegance Meets Professional Sophistication",
    description: "Ideal for weddings, conferences, and formal gatherings",
  },
  {
    id: "grand",
    name: "Grand Ballroom",
    image: grandBallroomHomeImage,
    heading: "The Ultimate Stage for Grand Celebrations",
    description: "Perfect for weddings, dinner dances, and glamorous events",
  },
  {
    id: "royal",
    name: "Royal Ballroom",
    image: royalBallroomHomeImage,
    heading: "Intimate Charm for Life’s Special Moments",
    description: "Best for birthdays, anniversaries, and private parties",
  },
];

export function SectionImage({ src, alt, className, onLoad, onError, ...attributes }) {
  const [isMissing, setIsMissing] = useState(false);

  const handleError = (event) => {
    setIsMissing(true);
    onError?.(event);
  };

  if (isMissing) {
    return (
      <div
        {...attributes}
        className={`${className} monarch-image-fallback`}
        role="img"
        aria-label={`${alt}; photo not added yet`}
      >
        <span>{alt}</span>
        <small>Photo coming soon</small>
      </div>
    );
  }

  return (
    <img
      {...attributes}
      className={className}
      src={src}
      alt={alt}
      loading="lazy"
      onLoad={onLoad}
      onError={handleError}
    />
  );
}

export default function HomeSections({ onNavigate }) {
  return (
    <div className="monarch-sections">
      <section className="monarch-highlights" aria-labelledby="highlights-heading">
        <div className="monarch-container">
          <div className="monarch-section-heading">
            <h2 id="highlights-heading">Explore Our Highlights</h2>
            <p>
              We combine tasteful design, versatile spaces, and impeccable service to
              create a venue where every moment becomes a cherished memory.
            </p>
          </div>

          <div className="monarch-highlight-grid">
            {highlights.map((highlight) => (
              <article className="monarch-highlight-card" key={highlight.id}>
                <img className="monarch-card-icon" src={brandingIcon} alt="" aria-hidden="true" />
                <h3>{highlight.title}</h3>
                <p>{highlight.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="monarch-ballrooms" aria-labelledby="ballrooms-heading">
        <div className="monarch-container">
          <div className="monarch-ballroom-intro">
            <h2 id="ballrooms-heading">Where Every Celebration<br />Finds Its Perfect Setting</h2>
            <p>
              Grand Monarch Ballrooms offer a perfect blend of sophistication and
              versatility, designed to host everything from grand weddings and
              corporate galas to intimate celebrations. Our three beautifully
              appointed venues, the Grand Ballroom, Tuscany Ballroom, and Royal
              Ballroom, feature exquisite décor, customizable lighting,
              and modern amenities to suit your event’s unique style. Whether you’re
              planning a lavish reception or a private gathering, our ballrooms
              provide the ideal backdrop for unforgettable moments.
            </p>
          </div>

          <div className="monarch-ballroom-grid">
            {ballrooms.map((ballroom) => (
              <article className="monarch-ballroom-card" key={ballroom.name}>
                <SectionImage
                  className="monarch-ballroom-photo"
                  src={ballroom.image}
                  alt={ballroom.name}
                />
                <div className="category">{ballroom.name}</div>
                <h3>{ballroom.heading}</h3>
                <p>{ballroom.description}</p>
                <a
                  className="monarch-ballroom-btn"
                  href={`${import.meta.env.BASE_URL}weddings-events#${ballroom.id}-ballroom`}
                  onClick={(event) => onNavigate?.(event, `${import.meta.env.BASE_URL}weddings-events#${ballroom.id}-ballroom`)}
                  aria-label={`View details for ${ballroom.name}`}
                >
                  View Details
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
