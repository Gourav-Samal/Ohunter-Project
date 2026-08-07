import React from "react";
import { Link } from "react-router-dom";
import {
  FiHome,
  FiBriefcase,
  FiUser,
  FiBell,
  FiLogOut,
} from "react-icons/fi";

import "./../styles/Landing.css";

const Navbar = () => {
  return (
    <header className="landing-navbar">

      <div className="nav-logo">

        <span className="logo-icon">O</span>

        <div>
          <h2>OHunter</h2>
          <small>The Hunt is On</small>
        </div>

      </div>

      <nav className="nav-links">

        <Link to="/">
          <FiHome />
          Home
        </Link>

        <Link to="/jobs">
          <FiBriefcase />
          Jobs
        </Link>

        <Link to="/profile">
          <FiUser />
          My Profile
        </Link>

      </nav>

      <div className="nav-actions">

        <button className="notification-btn">
          <FiBell />
        </button>

        <button className="logout-btn">
          <FiLogOut />
          Logout
        </button>

      </div>

    </header>
  );
};

export default Navbar;