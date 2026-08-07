import React from "react";
import { FiSearch, FiX } from "react-icons/fi";

export default function NetworkSearch({
  value,
  onChange,
}) {
  return (
    <div className="network-search">

      <FiSearch
        className="network-search-icon"
        size={18}
      />

      <input
        type="text"
        placeholder="Search your network..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search connections"
      />

      {value && (
        <button
          type="button"
          className="network-search-clear"
          onClick={() => onChange("")}
          aria-label="Clear search"
        >
          <FiX size={18} />
        </button>
      )}

    </div>
  );
}