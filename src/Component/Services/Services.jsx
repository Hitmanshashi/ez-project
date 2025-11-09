import React, { useContext } from "react";
import { globalvar } from "../../globalcontext/Globalcontext";
import { useNavigate } from "react-router-dom";
import "./Services.css";
import Navbar from "../Navbar/Navbar";

const Services = () => {
  const { img_service } = useContext(globalvar);
  const navigate = useNavigate();

  const handleNavigation = (heading) => {
    const routeMap = {
      "film production": "/film-production",
      "branding": "/branding",
      "art curation": "/art-curation",
    };
    navigate(routeMap[heading.toLowerCase()]);
  };

  return (
   <>
   <Navbar />
    <section className="services-section">
      <header className="services-header">
        <div className="brand-title">√Films</div>
        <div className="menu-icon">&#9776;</div> {/* Hamburger Menu */}
      </header>

      <h2 className="services-title">
        The storyboard reveals the breadth of our craft.
        <div className="underline"></div>
      </h2>

      <div className="cards-container">
        {img_service.map((service, idx) => (
          <div
            key={idx}
            className="polaroid-card"
            onClick={() => handleNavigation(service.heading)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && handleNavigation(service.heading)}
          >
            <div className="tape tape-left"></div>
            <div className="tape tape-right"></div>
            <img src={service.image} alt={service.heading} className="polaroid-image" />
            <p className="polaroid-caption">{service.heading}</p>
          </div>
        ))}
      </div>

      <footer className="decorative-footer"></footer>
    </section>
   </>
  );
};

export default Services;