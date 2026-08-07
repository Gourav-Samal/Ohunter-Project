import React from "react";
import { FiSearch } from "react-icons/fi";
import "./../styles/Landing.css";

const SEARCH_TAGS = ["React", "Spring Boot", "Java", "Python", "AWS"];

const SearchBar = ({
  value = "",
  onChange,
  onSubmit,
  placeholder = "Search jobs, skills, companies...",
}) => {
  const handleSubmit = () => {
    if (typeof onSubmit === "function") {
      onSubmit();
    }
  };

  const handleTagClick = (tag) => {
    if (typeof onChange === "function") {
      onChange({ target: { value: tag } });
    }

    if (typeof onSubmit === "function") {
      onSubmit(tag);
    }
  };

  return (
    <div className="search-section">

      <div className="search-container">

        <FiSearch className="search-icon" />

        <input
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        />

        <button type="button" onClick={handleSubmit}>
          SEARCH
        </button>

      </div>

      <div className="search-tags">

        {SEARCH_TAGS.map((tag) => (
          <span
            key={tag}
            onClick={() => handleTagClick(tag)}
            style={{ cursor: "pointer" }}
          >
            #{tag}
          </span>
        ))}

      </div>

    </div>
  );
};

export default SearchBar;

