import { useMemo, useState } from "react";
import { updateProfile } from "../services/profileApi";

export default function AboutModal({
  profile,
  userId,
  onClose,
  onSuccess,
}) {
  const [form, setForm] = useState({
    headline: profile.headline || "",
    about: profile.about || "",
    website: profile.website || "",
    githubUrl: profile.githubUrl || "",
    linkedinUrl: profile.linkedinUrl || "",
    portfolioUrl: profile.portfolioUrl || "",
    customProfileUrl: profile.customProfileUrl || "",
    phone: profile.phone || "",
    city: profile.city || "",
    country: profile.country || "",
    industry: profile.industry || "",
    currentPosition: profile.currentPosition || "",
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const aboutLength = useMemo(() => form.about.trim().length, [form.about]);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.about.trim()) {
      setError("About section cannot be empty.");
      return;
    }

    if (form.about.trim().length < 40) {
      setError("Write at least 40 characters so your summary feels complete.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      await updateProfile(userId, form);
      onSuccess();
    } catch (submitError) {
      console.error(submitError);
      setError(submitError?.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>Edit About</h2>
            <p>Refresh the key details employers see first.</p>
          </div>

          <button type="button" className="modal-close" onClick={onClose}>
            x
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="modal-grid">
            <div className="form-group wide">
              <label htmlFor="headline">Headline</label>
              <input
                id="headline"
                className="input-field"
                name="headline"
                value={form.headline}
                onChange={handleChange}
                placeholder="Frontend Developer | Java + React | Open to opportunities"
              />
            </div>

            <div className="form-group wide">
              <label htmlFor="about">About</label>
              <textarea
                id="about"
                className="input-field"
                name="about"
                rows="7"
                value={form.about}
                onChange={handleChange}
                placeholder="Describe your work, strengths, and what kind of roles you are targeting."
              />
              <span className="field-note">{aboutLength}/1000 characters</span>
            </div>

            <div className="form-group">
              <label htmlFor="currentPosition">Current Position</label>
              <input
                id="currentPosition"
                className="input-field"
                name="currentPosition"
                value={form.currentPosition}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="industry">Industry</label>
              <input
                id="industry"
                className="input-field"
                name="industry"
                value={form.industry}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="city">City</label>
              <input
                id="city"
                className="input-field"
                name="city"
                value={form.city}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="country">Country</label>
              <input
                id="country"
                className="input-field"
                name="country"
                value={form.country}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                className="input-field"
                name="phone"
                value={form.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                className="input-field"
                name="website"
                value={form.website}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="githubUrl">GitHub</label>
              <input
                id="githubUrl"
                className="input-field"
                name="githubUrl"
                value={form.githubUrl}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="linkedinUrl">LinkedIn</label>
              <input
                id="linkedinUrl"
                className="input-field"
                name="linkedinUrl"
                value={form.linkedinUrl}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="portfolioUrl">Portfolio</label>
              <input
                id="portfolioUrl"
                className="input-field"
                name="portfolioUrl"
                value={form.portfolioUrl}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="customProfileUrl">Public Profile URL</label>
              <input
                id="customProfileUrl"
                className="input-field"
                name="customProfileUrl"
                value={form.customProfileUrl}
                onChange={handleChange}
              />
            </div>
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
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
