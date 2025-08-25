import "./Body.css";
import plane from "../../../Img/plane.svg";
import Image from "../../../Img/Image.svg";
import Category from "./Category";
import Group48 from "../../../Img/Group48.png";
import Group49 from "../../../Img/Group49.png";
import Group50 from "../../../Img/Group50.png";

function Body() {
  const services = [
    {
      icon: Group48,
      title: "Calculated Weather",
      description:
        "Built Wicket longer admire do barton vanity itself do in it.",
    },
    {
      icon: plane,
      title: "Best Flights",
      description:
        "Engrossed listening. Park gate sell they west hard for the.",
      highlight: true,
    },
    {
      icon: Group50,
      title: "Local Events",
      description:
        "Barton vanity itself do in it. Preferred to men it engrossed listening.",
    },
    {
      icon: Group49,
      title: "Customization",
      description:
        "We deliver outsourced aviation services for military customers",
    },
  ];
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <p className="hero-subtitle">BEST DESTINATIONS AROUND THE WORLD</p>
          <h1 className="hero-title">
            Travel, <span className="highlight">enjoy</span>
            <br />
            and live a new
            <br />
            and <strong>full life</strong>
          </h1>
          <p className="hero-description">
            Built Wicket longer admire do barton vanity itself do in it.
            <br />
            Preferred to sportsmen it engrossed listening. Park gate sell they
            west hard for the.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">Find out more</button>
            <button className="btn-play">
              <span className="play-icon">▶</span> Play Demo
            </button>
          </div>
        </div>

        <div className="hero-image">
          <img src={Image} alt="Traveler" />
          <img src={plane} className="plane plane-1" alt="Plane" />
          <img src={plane} className="plane plane-2" alt="Plane" />
        </div>
      </section>
      <section className="category-section">
        <Category
          subHeading="Category"
          heading="We Offer Best Services"
          services={services}
        />
      </section>
    </>
  );
}

export default Body;
