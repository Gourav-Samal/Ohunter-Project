import React from "react";
import {
  FiTarget,
  FiCpu,
  FiBriefcase,
  FiZap,
} from "react-icons/fi";

import "./../styles/Landing.css";

const FloatingElements = () => {
  return (
    <>

      {/* Left Top */}
      <div className="floating floating-1">
        <div className="floating-circle">
          <FiTarget />
        </div>
      </div>

      {/* Right Top */}
      <div className="floating floating-2">
        <div className="floating-circle">
          <FiCpu />
        </div>
      </div>

      {/* Left Bottom */}
      <div className="floating floating-3">
        <div className="floating-circle">
          <FiBriefcase />
        </div>
      </div>

      {/* Right Bottom */}
      <div className="floating floating-4">
        <div className="floating-circle">
          <FiZap />
        </div>
      </div>

      {/* Radar Rings */}
      <div className="radar radar1"></div>
      <div className="radar radar2"></div>

      {/* Small Glowing Dots */}
      <span className="dot dot1"></span>
      <span className="dot dot2"></span>
      <span className="dot dot3"></span>
      <span className="dot dot4"></span>

    </>
  );
};

export default FloatingElements;