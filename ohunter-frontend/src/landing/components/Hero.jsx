import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./../styles/Landing.css";

import SearchBar from "./SearchBar";
import FloatingElements from "./FloatingElements";

const Hero = () => {
  const navigate = useNavigate();

  const [keyword, setKeyword] = useState("");

  const handleSearch = (tagKeyword) => {
    const query = (tagKeyword || keyword).trim();

    if (!query) {
      navigate("/jobs");
      return;
    }

    navigate(`/jobs?keyword=${encodeURIComponent(query)}`);
  };

  return (
      <section className="hero">
        <div className="hero-overlay"></div>

        <div className="hero-content">
        <span className="hero-tag">
          OPERATIONAL INTELLIGENCE
        </span>

          <h1 className="hero-title">
            The Hunt is <span>On.</span>
          </h1>

          <p className="hero-description">
            Discover your next opportunity with OHunter.
            Search thousands of verified jobs, build your
            professional profile, and connect with recruiters
            faster than ever before.
          </p>

          <SearchBar
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onSubmit={handleSearch}
              placeholder="Search jobs, skills, companies..."
          />

          <div className="hero-buttons">
            <button
                className="primary-btn"
                onClick={() => navigate("/jobs")}
            >
              Browse Jobs
            </button>

            <button
                className="secondary-btn"
                onClick={() => navigate("/profile")}
            >
              My Profile
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <h2>2.4K+</h2>
              <span>Live Jobs</span>
            </div>

            <div className="stat">
              <h2>950+</h2>
              <span>Companies</span>
            </div>

            <div className="stat">
              <h2>12K+</h2>
              <span>Developers</span>
            </div>
          </div>
        </div>

        <FloatingElements />
      </section>
  );
};

export default Hero;