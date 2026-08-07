import { useMemo, useState } from "react";
import FeaturedModal from "./FeaturedModal";
import useFeatured from "../hooks/useFeatured";

function formatFeaturedType(type = "") {
  return type
    .toLowerCase()
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export default function FeaturedCard({ userId }) {
  const {
    featured,
    loading,
    remove,
    reload,
  } = useFeatured(userId);

  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");

  const visibleItems = useMemo(
    () =>
      [...featured].sort(
        (first, second) =>
          (first.displayOrder ?? 0) - (second.displayOrder ?? 0)
      ),
    [featured]
  );

  function handleAdd() {
    setSelected(null);
    setOpen(true);
  }

  function handleEdit(item) {
    setSelected(item);
    setOpen(true);
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this featured item?")) {
      return;
    }

    setError("");

    try {
      await remove(id);
      await reload();
    } catch (deleteError) {
      console.error(deleteError);
      setError(deleteError?.message || "Failed to delete featured item.");
    }
  }

  return (
    <>
      <section className="card profile-card" id="featured-section">
        <div className="card-header">
          <div>
            <h2>Featured</h2>
            <p className="section-subtitle">
              Highlight standout projects, portfolio links, case studies, or public work.
            </p>
          </div>

          <button
            type="button"
            className="btn-primary"
            onClick={handleAdd}
          >
            Add Featured
          </button>
        </div>

        {loading ? (
          <div className="empty-state compact">
            <div className="empty-state-icon">...</div>
            <p>Loading featured items...</p>
          </div>
        ) : visibleItems.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">F</div>
            <h3>No featured work yet</h3>
            <p>Add your best projects or links to make your profile feel credible and complete.</p>
            <button
              type="button"
              className="btn-primary"
              onClick={handleAdd}
            >
              Create First Item
            </button>
          </div>
        ) : (
          <div className="featured-grid">
            {visibleItems.map((item) => (
              <article
                key={item.id}
                className="featured-showcase-card"
              >
                <div className="featured-thumb">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.title} />
                  ) : (
                    <div className="featured-thumb-fallback">
                      {formatFeaturedType(item.type).slice(0, 1)}
                    </div>
                  )}
                </div>

                <div className="featured-content">
                  <div className="featured-topline">
                    <span className="badge">{formatFeaturedType(item.type)}</span>
                    <span className={`status-chip ${item.active ? "active" : "muted"}`}>
                      {item.active ? "Visible" : "Hidden"}
                    </span>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description || "No description provided."}</p>

                  <div className="featured-links">
                    {item.url ? (
                      <a href={item.url} target="_blank" rel="noreferrer">
                        Open Link
                      </a>
                    ) : null}
                    {item.fileUrl ? (
                      <a href={item.fileUrl} target="_blank" rel="noreferrer">
                        Open File
                      </a>
                    ) : null}
                  </div>

                  <div className="item-actions">
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {error ? (
          <div className="profile-inline-message error">{error}</div>
        ) : null}
      </section>

      {open ? (
        <FeaturedModal
          userId={userId}
          featured={selected}
          onClose={() => setOpen(false)}
          onSuccess={() => {
            reload();
            setOpen(false);
          }}
        />
      ) : null}
    </>
  );
}
