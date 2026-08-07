import React from "react";
import "./../styles/Landing.css";

const AnimatedBackground = () => {
  return (
    <div className="animated-background">

      <div className="gradient-orb orb1"></div>
      <div className="gradient-orb orb2"></div>
      <div className="gradient-orb orb3"></div>

      <div className="grid-overlay"></div>

      <div className="noise-overlay"></div>

    </div>
  );
};

export default AnimatedBackground;