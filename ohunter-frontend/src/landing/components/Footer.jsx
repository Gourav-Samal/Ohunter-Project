import React from "react";
import { Link } from "react-router-dom";
import {
  FiGithub,
  FiLinkedin,
  FiTwitter,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";

import "./../styles/Landing.css";

const Footer = () => {
  return (
    <footer className="landing-footer">

      <div className="footer-container">

        {/* Company */}

        <div className="footer-column">

          <div className="footer-logo">

            <div className="footer-logo-icon">
              O
            </div>

            <div>

              <h2>OHunter</h2>

              <span>The Hunt is On.</span>

            </div>

          </div>

          <p>
            Connecting talented professionals with
            the world's best companies through an
            intelligent hiring platform.
          </p>

          <div className="footer-social">

            <a href="#">
              <FiGithub />
            </a>

            <a href="#">
              <FiLinkedin />
            </a>

            <a href="#">
              <FiTwitter />
            </a>

          </div>

        </div>

        {/* Navigation */}

        <div className="footer-column">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>

          <Link to="/jobs">Jobs</Link>

          <Link to="/profile">My Profile</Link>

          <Link to="/about">About</Link>

        </div>

        {/* Resources */}

        <div className="footer-column">

          <h3>Resources</h3>

          <Link to="/privacy">Privacy Policy</Link>

          <Link to="/terms">Terms & Conditions</Link>

          <Link to="/contact">Contact</Link>

          <Link to="/faq">Help Center</Link>

        </div>

        {/* Contact */}

        <div className="footer-column">

          <h3>Contact</h3>

          <p>

            <FiMapPin />

            Bhubaneswar, Odisha

          </p>

          <p>

            <FiPhone />

            +91 XXXXX XXXXX

          </p>

          <p>

            <FiMail />

            support@ohunter.com

          </p>

        </div>

      </div>

      <div className="footer-bottom">

        <span>

          © {new Date().getFullYear()} OHunter.
          All Rights Reserved.

        </span>

        <span>

          Built with ❤️ using React & Spring Boot

        </span>

      </div>

    </footer>
  );
};

export default Footer;