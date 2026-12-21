import aboutHeaderImage from "./assets/about-himg.jpg";
import aboutStoryImage from "./assets/1secimgab.png";
import aboutLocationImage from "./assets/2secimgab.png";
import patternImage from "./assets/pattern.png";
import brandingIcon from "./assets/branding-icon-monarch.svg";
import "./AboutPage.css";

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-banner" aria-label="About Grand Monarch">
        <img src={aboutHeaderImage} alt="Grand Monarch building and entrance" />
      </section>
      <div className="about-decoration" aria-hidden="true">
        <img src={patternImage} alt="" />
      </div>

      <div className="about-container">
        <section className="about-row" aria-labelledby="about-story-heading">
          <div className="about-text">
            <h1 id="about-story-heading">Our Story <img className="about-heading-icon" src={brandingIcon} alt="" aria-hidden="true" /></h1>
            <p>
              Grand Monarch began with a vision to create a venue that redefines
              elegance, blending timeless luxury with modern accessibility. Born
              from a passion for hospitality and a commitment to excellence, we
              set out to craft a space that would elevate life&apos;s most
              cherished moments.
            </p>
            <p>
              From the very first brick to the final flourish, every element of
              Grand Monarch was designed with care. Our interiors echo
              sophistication, featuring opulent detailing, ambient lighting, and
              a warm, welcoming atmosphere. Whether it&apos;s a dream wedding, an
              intimate celebration, a corporate gathering, or an evening of fine
              dining, we believe every experience deserves to feel grand.
            </p>
            <p>
              At Grand Monarch, it&apos;s not just about the venue — it&apos;s
              about the feeling. The quiet confidence of seamless service, the
              comfort of thoughtful design, and the joy of unforgettable
              memories. This is more than a destination. This is your stage,
              your celebration, your story crowned in elegance.
            </p>
          </div>
          <div className="about-image">
            <img className="about-photo about-composite-photo" src={aboutStoryImage} alt="Grand Monarch exterior" loading="lazy" />
          </div>
        </section>

        <section className="about-row location-row" aria-labelledby="about-location-heading">
          <div className="about-image">
            <img className="about-photo about-composite-photo" src={aboutLocationImage} alt="The entrance to Grand Monarch in Thalawathugoda" loading="lazy" />
          </div>
          <div className="about-text">
            <h2 id="about-location-heading">Our Location <img className="about-heading-icon" src={brandingIcon} alt="" aria-hidden="true" /></h2>
            <p>
              Situated in the heart of Thalawathugoda, in Colombo District,
              Grand Monarch enjoys close proximity to Sri Jayewardenepura Kotte,
              the capital of Sri Lanka. Easily accessible with ample parking and
              valet services, it&apos;s an ideal location for local and
              destination guests.
            </p>
            <p>
              With ample parking facilities and convenient valet services, Grand
              Monarch offers a seamless arrival experience. Whether you&apos;re
              planning a local gathering or hosting guests from afar, our
              location serves as the perfect meeting point for any special
              occasion or corporate event.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
