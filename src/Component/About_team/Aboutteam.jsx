import React from "react";
import { Link } from "react-router-dom";  // Import Link for navigation
import "./Aboutteam.css";

export default function Aboutteam() {
  return (
    <div className="about-container">
      <div className="about-top">
        <div className="about-left">
          <div className="monument-box">
            <div>
              <img
                src="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2Vic2l0ZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600"
                alt=""
                className="monument"
              />
            </div>
            <p className="label">Beautifully Expressed</p>
          </div>
        </div>

        <div className="about-right">
          <div className="note-box">
            <p>
              Some craft films. Some build brands. Some curate art. We mingle
              them together — a collective of storytellers driven by one belief:
              every project deserves to become a tale, not just a message.
            </p>
            <p>
              From first spark to final scene — from raw ideas to timeless
              visuals — we shape stories that stay with you.
            </p>
          </div>
        </div>
      </div>

      <div className="about-bottom">
        <div>
          <img
            src="https://plus.unsplash.com/premium_photo-1710961232986-36cead00da3c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bW92aWV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600"
            alt=""
            className="silhouette"
          />
        </div>
        <p className="film-makers">Film Makers</p>
        <p className="bottom-text">Take a closer look at the stories we bring to life</p>
        <div className="button-container"> <Link to="/portfolio" className="portfolio-button"> View Our Portfolio </Link> </div>
      </div>

     
    </div>
  );
}
