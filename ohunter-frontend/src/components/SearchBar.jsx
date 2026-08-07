import React, { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import "./../styles/Landing.css";

const SearchBar = () => {
    const [search, setSearch] = useState("");
    const navigate = useNavigate();

    const handleSearch = () => {
        const keyword = search.trim();

        if (!keyword) return;

        navigate(`/jobs?keyword=${encodeURIComponent(keyword)}`);
    };

    return (
        <div className="search-section">

            <div className="search-container">

                <FiSearch className="search-icon" />

                <input
                    type="text"
                    placeholder="Search jobs, skills, companies..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            handleSearch();
                        }
                    }}
                />

                <button onClick={handleSearch}>
                    SEARCH
                </button>

            </div>

            <div className="search-tags">
        <span
            onClick={() => navigate("/jobs?keyword=React")}
            style={{ cursor: "pointer" }}
        >
          #React
        </span>

                <span
                    onClick={() => navigate("/jobs?keyword=Spring Boot")}
                    style={{ cursor: "pointer" }}
                >
          #Spring Boot
        </span>

                <span
                    onClick={() => navigate("/jobs?keyword=Java")}
                    style={{ cursor: "pointer" }}
                >
          #Java
        </span>

                <span
                    onClick={() => navigate("/jobs?keyword=Python")}
                    style={{ cursor: "pointer" }}
                >
          #Python
        </span>

                <span
                    onClick={() => navigate("/jobs?keyword=AWS")}
                    style={{ cursor: "pointer" }}
                >
          #AWS
        </span>
            </div>

        </div>
    );
};

export default SearchBar;