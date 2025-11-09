import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h2 className="navbar-logo">V<span className="highlight">Films</span></h2>
      </div>
      <ul className="navbar-links">
        <li>
          <Link to="/film-production" className="nav-link">Film Production</Link>
        </li>
        <li>
          <Link to="/branding" className="nav-link">Branding</Link>
        </li>
        <li>
          <Link to="/art-curations" className="nav-link">Art Curation</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
