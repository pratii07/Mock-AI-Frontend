import React from "react";
import "./Hero.css";
import heroImage from "../assets/hero-image.webp";
import { Link } from "react-router-dom";
import Interview from "../pages/Interview";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-right">
        <h1>Practice mock interviews with peers and AI</h1>
        <p>
          Join thousands of tech candidates practicing interviews to land jobs.
          Practice real questions over video chat in a collaborative environment
          with helpful AI feedback.
        </p>
        <Link to="/interview">
          <button className="hero-btn">Start practicing for free</button>
        </Link>
        <span id="who-tag">See how it works</span>
      </div>
      <div className="hero-left">
        <img src={heroImage} alt="Hero" />
      </div>
    </section>
  );
}

export default Hero;
