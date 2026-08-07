import { useState } from "react";

const categories = [
  "All Jobs",
  "Frontend",
  "Backend",
  "Full Stack",
  "Java",
  "React",
  "Python",
  "DevOps",
  "UI/UX",
];

export default function JobCategoryTabs({
  selected = "All Jobs",
  onChange,
}) {
  const [active, setActive] = useState(selected);

  const handleSelect = (category) => {
    setActive(category);

    if (onChange) {
      onChange(category);
    }
  };

  return (
    <div className="job-category-tabs">
      {categories.map((category) => (
        <button
          key={category}
          className={`category-tab ${
            active === category ? "active" : ""
          }`}
          onClick={() => handleSelect(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}