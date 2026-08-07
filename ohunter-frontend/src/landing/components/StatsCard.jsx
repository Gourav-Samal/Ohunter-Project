import React from "react";
import "./../styles/Landing.css";

const StatsCard = ({
  icon,
  title,
  value,
  color = "#3b82f6",
  description,
}) => {
  return (
    <div className="stats-card">

      <div
        className="stats-icon"
        style={{ background: color }}
      >
        {icon}
      </div>

      <div className="stats-content">

        <h2>{value}</h2>

        <h4>{title}</h4>

        <p>{description}</p>

      </div>

    </div>
  );
};

export default StatsCard;