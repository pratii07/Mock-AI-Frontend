import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left section */}
        <div className="footer-left">
          <h3>Interview App</h3>
          <p>Practice interviews, get feedback, and level up your career.</p>
        </div>

        {/* Middle section */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#privacy">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Right section */}
        <div className="footer-social">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-linkedin-in"></i></a>
            <a href="#"><i className="fab fa-github"></i></a>
          </div>
        </div>
      </div>

      {/* Bottom copyright */}
      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} Interview App. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
