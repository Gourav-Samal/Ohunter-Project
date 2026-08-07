import {
  JOB_TYPE_OPTIONS,
  CATEGORY_OPTIONS,
  EMPLOYMENT_LEVEL_OPTIONS,
  QUALIFICATION_OPTIONS,
} from "../utils/jobUtils";

export default function JobFormFields({ form, onChange, disabled = false }) {
  return (
      <div className="job-form-stack">

  {/* Basic Information */}

  <div className="form-grid-two">

    <label className="field">
      <span>Job Title *</span>

      <input
        className="input-field"
        type="text"
        value={form.title}
        onChange={(e) => onChange("title", e.target.value)}
        placeholder="Senior Java Developer"
        required
        disabled={disabled}
      />

    </label>

    <label className="field">

      <span>Company Name *</span>

      <input
        className="input-field"
        type="text"
        value={form.companyName}
        onChange={(e) => onChange("companyName", e.target.value)}
        placeholder="Google India"
        required
        disabled={disabled}
      />

    </label>

  </div>

  <div className="form-grid-two">

    <label className="field">

      <span>Location *</span>

      <input
        className="input-field"
        type="text"
        value={form.location}
        onChange={(e) => onChange("location", e.target.value)}
        placeholder="Bangalore"
        required
        disabled={disabled}
      />

    </label>

    <label className="field">

      <span>Job Type *</span>

      <select
        className="input-field"
        value={form.jobType}
        onChange={(e) => onChange("jobType", e.target.value)}
        disabled={disabled}
      >

        {JOB_TYPE_OPTIONS.map((option) => (

          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>

        ))}

      </select>

    </label>

  </div>

  <div className="form-grid-two">

    <label className="field">
    <span>Category *</span>

    <input
      className="input-field"
      type="text"
      value={form.category}
      onChange={(e) => onChange("category", e.target.value)}
      placeholder="Software Development, AI/ML, Cyber Security..."
      required
      disabled={disabled}
    />
  </label>

    <label className="field">

      <span>Employment Level *</span>

      <select
        className="input-field"
        value={form.employmentLevel}
        onChange={(e) => onChange("employmentLevel", e.target.value)}
      >

        {EMPLOYMENT_LEVEL_OPTIONS.map((option) => (

          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>

        ))}

      </select>

    </label>

  </div>

  <label className="field">

    <span>Required Skills *</span>

    <textarea
      className="input-field"
      rows={4}
      value={form.requiredSkills}
      onChange={(e) => onChange("requiredSkills", e.target.value)}
      placeholder="Java, Spring Boot, React.js, Docker, AWS, MySQL"
      disabled={disabled}
    />

  </label>

  <label className="field">

    <span>Qualification *</span>

    <select
      className="input-field"
      value={form.qualification}
      onChange={(e) => onChange("qualification", e.target.value)}
    >

      {QUALIFICATION_OPTIONS.map((option) => (

        <option
          key={option.value}
          value={option.value}
        >
          {option.label}
        </option>

      ))}

    </select>

  </label>

  {/* Experience */}

  <div className="form-grid-two">

    <label className="field">

      <span>Minimum Experience</span>

      <input
        className="input-field"
        type="number"
        min="0"
        value={form.minExperience}
        onChange={(e) => onChange("minExperience", e.target.value)}
        placeholder="0"
      />

    </label>

    <label className="field">

      <span>Maximum Experience</span>

      <input
        className="input-field"
        type="number"
        min="0"
        value={form.maxExperience}
        onChange={(e) => onChange("maxExperience", e.target.value)}
        placeholder="5"
      />

    </label>

  </div>

      <label className="field">
        <span>Description</span>
        <textarea
          className="input-field"
          rows="5"
          value={form.description}
          onChange={(event) => onChange("description", event.target.value)}
          placeholder="Describe responsibilities, expectations, and what success looks like."
          disabled={disabled}
        />
      </label>

      <label className="toggle-switch">
        <input
          type="checkbox"
          checked={form.fresherFriendly}
          onChange={(event) => onChange("fresherFriendly", event.target.checked)}
          disabled={disabled}
        />
        <span className="toggle-slider" aria-hidden="true" />
        <span>Fresher Friendly</span>
      </label>
    </div>
  );
}
