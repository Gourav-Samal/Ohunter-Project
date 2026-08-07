import React from "react";
import { FiMapPin, FiBookmark } from "react-icons/fi";
import "./../styles/Landing.css";

const FloatingJobCard = ({
  title = "Senior Java Developer",
  company = "Google",
  location = "Bengaluru, India",
  salary = "₹18 LPA",
  type = "Full Time",
  skills = ["Java", "Spring Boot", "Microservices"],
}) => {
  return (
    <div className="floating-job-card">

      <div className="job-card-header">

        <div className="company-logo">
          G
        </div>

        <button className="save-btn">
          <FiBookmark />
        </button>

      </div>

      <div className="job-card-body">

        <h3>{title}</h3>

        <p className="company-name">
          {company}
        </p>

        <div className="job-location">

          <FiMapPin />

          <span>{location}</span>

        </div>

        <div className="salary">
          {salary}
        </div>

        <div className="job-type">
          {type}
        </div>

        <div className="skills">

          {skills.map((skill, index) => (
            <span key={index}>
              {skill}
            </span>
          ))}

        </div>

      </div>

      <button className="apply-btn">
        Apply Now
      </button>

    </div>
  );
};

export default FloatingJobCard;