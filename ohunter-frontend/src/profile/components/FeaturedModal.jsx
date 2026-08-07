import { useState } from "react";
import {
  createFeatured,
  updateFeatured,
} from "../services/featuredApi";

const FEATURED_TYPES = [
  "WEBSITE",
  "GITHUB",
  "LINKEDIN",
  "RESUME",
  "PROJECT",
  "CERTIFICATE",
  "PORTFOLIO",
  "IMAGE",
  "VIDEO",
  "LINK",
];

export default function FeaturedModal({
  userId,
  featured,
  onClose,
  onSuccess,
}) {
  const [form, setForm] = useState({
    title: featured?.title || "",
    description: featured?.description || "",
    type: featured?.type || "PROJECT",
    url: featured?.url || "",
    imageUrl: featured?.imageUrl || "",
    fileUrl: featured?.fileUrl || "",
    displayOrder: featured?.displayOrder || 0,
    active: featured?.active ?? true,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.title.trim()) {
      setError("Title is required.");
      return;
    }

    if (!form.description.trim()) {
      setError("Description is required.");
      return;
    }

    if (!form.url.trim() && !form.fileUrl.trim()) {
      setError("Add at least one public link or file URL.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      if (featured) {
        await updateFeatured(
          userId,
          featured.id,
          {
            ...form,
            displayOrder: Number(form.displayOrder) || 0,
          }
        );
      } else {
        await createFeatured(
          userId,
          {
            ...form,
            displayOrder: Number(form.displayOrder) || 0,
          }
        );
      }

      onSuccess();
    } catch (submitError) {
      console.error(submitError);
      setError(submitError?.message || "Failed to save featured item.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>{featured ? "Edit Featured" : "Add Featured"}</h2>
            <p>Showcase a project, link, certificate, or portfolio asset.</p>
          </div>

          <button type="button" className="modal-close" onClick={onClose}>
            x
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="modal-grid">
            <div className="form-group wide">
              <label htmlFor="featured-title">Title</label>
              <input
                id="featured-title"
                className="input-field"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="OHunter Job Portal"
                required
              />
            </div>

            <div className="form-group wide">
              <label htmlFor="featured-description">Description</label>
              <textarea
                id="featured-description"
                className="input-field"
                rows="5"
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Explain why this piece of work matters."
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="featured-type">Type</label>
              <select
                id="featured-type"
                className="input-field"
                name="type"
                value={form.type}
                onChange={handleChange}
              >
                {FEATURED_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="featured-displayOrder">Display Order</label>
              <input
                id="featured-displayOrder"
                className="input-field"
                type="number"
                min="0"
                name="displayOrder"
                value={form.displayOrder}
                onChange={handleChange}
              />
            </div>

            <div className="form-group wide">
              <label htmlFor="featured-url">Primary URL</label>
              <input
                id="featured-url"
                className="input-field"
                name="url"
                value={form.url}
                onChange={handleChange}
                placeholder="https://..."
              />
            </div>

            <div className="form-group wide">
              <label htmlFor="featured-imageUrl">Thumbnail Image URL</label>
              <input
                id="featured-imageUrl"
                className="input-field"
                name="imageUrl"
                value={form.imageUrl}
                onChange={handleChange}
                placeholder="https://..."
              />
            </div>

            <div className="form-group wide">
              <label htmlFor="featured-fileUrl">File URL</label>
              <input
                id="featured-fileUrl"
                className="input-field"
                name="fileUrl"
                value={form.fileUrl}
                onChange={handleChange}
                placeholder="https://..."
              />
            </div>

            <label className="checkbox-row wide">
              <input
                type="checkbox"
                name="active"
                checked={form.active}
                onChange={handleChange}
              />
              <span>Visible on profile</span>
            </label>
          </div>

          {error ? (
            <div className="profile-inline-message error">{error}</div>
          ) : null}

          <div className="modal-footer">
            <button
              type="button"
              className="btn-ghost"
              onClick={onClose}
              disabled={saving}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="btn-primary"
              disabled={saving}
            >
              {saving ? "Saving..." : featured ? "Update Item" : "Save Item"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
