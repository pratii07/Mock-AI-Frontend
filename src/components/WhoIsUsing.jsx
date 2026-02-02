import React from "react";
import "./WhoIsUsing.css";
import heroImage from "../assets/interview.png"; 

const WhoIsUsing = () => {
  return (
    <section className="who-container">
      <div className="who-image">
        <img src={heroImage} alt="Tech professionals preparing interviews" />
      </div>

      <div className="who-content">
        <span className="who-tag">Who's using it</span>
        <h2>How everyone in tech prepares</h2>
        <p>
          Exponent Practice supports interview prep for everyone in tech.
          From product management to software engineering and data roles,
          there are thousands of practice questions to choose from.
        </p>
      </div>
    </section>
  );
};

export default WhoIsUsing;
