const CATEGORIES = [
  { id: "all", label: "ALL JOBS", icon: "📋" },
  { id: "frontend", label: "FRONTEND", icon: "🎨" },
  { id: "backend", label: "BACKEND", icon: "🛠️" },
  { id: "data-science", label: "DATA SCIENCE", icon: "📊" },
  { id: "devops", label: "DEVOPS", icon: "☁️" },
  { id: "ui-ux", label: "UI/UX", icon: "✨" },
];

export default function JobCategoryTabs({ activeCategory, onChange }) {
  return (
    <div className="jobs-category-tabs">
      {CATEGORIES.map((category) => (
        <button
          key={category.id}
          type="button"
          className={`jobs-category-tab${activeCategory === category.id ? " active" : ""}`}
          onClick={() => onChange(category.id)}
        >
          <span aria-hidden="true">{category.icon}</span>
          <span>{category.label}</span>
        </button>
      ))}
    </div>
  );
}
