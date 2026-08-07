import React from "react";
import {
  FiBriefcase,
  FiUsers,
  FiTrendingUp,
  FiUserCheck,
} from "react-icons/fi";

import Navbar from "../components/Navbar";
import AnimatedBackground from "../components/AnimatedBackground";
import Hero from "../components/Hero";
import FloatingJobCard from "../components/FloatingJobCard";
import DashboardPreview from "../components/DashboardPreview";
import StatsCard from "../components/StatsCard";
import Footer from "../components/Footer";

import "../styles/Landing.css";

const LandingPage = () => {
  return (
    <div className="landing-page">

      {/* Animated Background */}
      <AnimatedBackground />

      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Floating Section */}

      <section className="landing-showcase">

        <div className="landing-left">

          <FloatingJobCard
            company="Google"
            position="Senior Java Developer"
            salary="₹25 LPA"
            location="Remote"
            type="Full Time"
            logo="G"
          />

          <FloatingJobCard
            company="Amazon"
            position="React Developer"
            salary="₹18 LPA"
            location="Hyderabad"
            type="Remote"
            logo="A"
          />

        </div>

        <div className="landing-right">

          <DashboardPreview />

        </div>

      </section>

      {/* Statistics */}

      <section className="landing-stats">

        <StatsCard
          icon={<FiBriefcase />}
          title="Active Jobs"
          value="2,450"
          description="Live opportunities"
          color="#2563eb"
        />

        <StatsCard
          icon={<FiUsers />}
          title="Companies"
          value="980"
          description="Hiring companies"
          color="#10b981"
        />

        <StatsCard
          icon={<FiTrendingUp />}
          title="Applications"
          value="15K+"
          description="Applications submitted"
          color="#8b5cf6"
        />

        <StatsCard
          icon={<FiUserCheck />}
          title="Recruiters"
          value="620"
          description="Verified recruiters"
          color="#f97316"
        />

      </section>

      {/* Footer */}

      <Footer />

    </div>
  );
};

export default LandingPage;