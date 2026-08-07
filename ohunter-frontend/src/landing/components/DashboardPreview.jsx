import React from "react";
import {
  FiUsers,
  FiBriefcase,
  FiTrendingUp,
  FiActivity,
} from "react-icons/fi";

import "./../styles/Landing.css";

const DashboardPreview = () => {
  return (
    <div className="dashboard-preview">

      <div className="dashboard-header">

        <div>
          <h3>OHunter Dashboard</h3>
          <span>Live Analytics</span>
        </div>

        <div className="live-badge">
          LIVE
        </div>

      </div>

      <div className="dashboard-cards">

        <div className="mini-card">

          <FiBriefcase className="mini-icon"/>

          <h2>2,450</h2>

          <p>Active Jobs</p>

        </div>

        <div className="mini-card">

          <FiUsers className="mini-icon"/>

          <h2>980</h2>

          <p>Companies</p>

        </div>

        <div className="mini-card">

          <FiTrendingUp className="mini-icon"/>

          <h2>15K+</h2>

          <p>Applications</p>

        </div>

      </div>

      <div className="dashboard-chart">

        <div className="chart-bars">

          <span style={{height:"45%"}}></span>
          <span style={{height:"80%"}}></span>
          <span style={{height:"65%"}}></span>
          <span style={{height:"95%"}}></span>
          <span style={{height:"60%"}}></span>
          <span style={{height:"88%"}}></span>
          <span style={{height:"100%"}}></span>

        </div>

      </div>

      <div className="dashboard-footer">

        <FiActivity/>

        <span>
          +24% Growth this month
        </span>

      </div>

    </div>
  );
};

export default DashboardPreview;