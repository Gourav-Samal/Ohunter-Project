import LoadingSpinner from "./LoadingSpinner";

const RANGE_MIN = 0;
const RANGE_MAX = 3000000;
const RANGE_STEP = 10000;

function clampValue(value, fallback) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) {
    return fallback;
  }

  return Math.min(RANGE_MAX, Math.max(RANGE_MIN, parsed));
}

function formatSalary(value) {
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(value);
}

export default function JobFiltersPanel({
  keyword,
  location,
  salaryMin,
  salaryMax,
  fresherOnly,
  loading,
  onKeywordChange,
  onLocationChange,
  onSalaryMinChange,
  onSalaryMaxChange,
  onFresherChange,
  onSubmit,
  onClear,
  onResetAll,
}) {
  const minValue = clampValue(salaryMin, RANGE_MIN);
  const maxValue = clampValue(salaryMax, RANGE_MAX);
  const safeMinValue = Math.min(minValue, maxValue);
  const safeMaxValue = Math.max(minValue, maxValue);
  const selectedLeft = ((safeMinValue - RANGE_MIN) / (RANGE_MAX - RANGE_MIN)) * 100;
  const selectedWidth = ((safeMaxValue - safeMinValue) / (RANGE_MAX - RANGE_MIN)) * 100;

  return (
    <section className="jobs-search card">
      <form className="search-grid jobs-search-grid" onSubmit={onSubmit}>
        <label className="search-field jobs-search-field-wide">
          <span>Keyword</span>
          <input
            className="input-field"
            value={keyword}
            onChange={(event) => onKeywordChange(event.target.value)}
            placeholder="Keyword / tech stack / company"
          />
        </label>

        <label className="search-field">
          <span>Location</span>
          <input
            className="input-field"
            value={location}
            onChange={(event) => onLocationChange(event.target.value)}
            placeholder="Location"
          />
        </label>

        <section className="search-field jobs-salary-range-field">
          <span>Salary Range</span>

          <div className="jobs-salary-range-shell">
            <div className="jobs-salary-range-track" aria-hidden="true">
              <div
                className="jobs-salary-range-progress"
                style={{
                  left: `${selectedLeft}%`,
                  width: `${selectedWidth}%`,
                }}
              />
            </div>

            <input
              className="jobs-salary-range-input"
              type="range"
              min={RANGE_MIN}
              max={RANGE_MAX}
              step={RANGE_STEP}
              value={safeMinValue}
              onChange={(event) =>
                onSalaryMinChange(String(Math.min(Number(event.target.value), safeMaxValue)))
              }
              aria-label="Minimum salary"
            />

            <input
              className="jobs-salary-range-input"
              type="range"
              min={RANGE_MIN}
              max={RANGE_MAX}
              step={RANGE_STEP}
              value={safeMaxValue}
              onChange={(event) =>
                onSalaryMaxChange(String(Math.max(Number(event.target.value), safeMinValue)))
              }
              aria-label="Maximum salary"
            />
          </div>

          <div className="jobs-salary-range-values">
            <span>Min Rs. {formatSalary(safeMinValue)}</span>
            <span>Max Rs. {formatSalary(safeMaxValue)}</span>
          </div>

          <div className="jobs-salary-range-boxes">
            <label className="search-field">
              <span>Minimum salary</span>
              <input
                className="input-field"
                type="number"
                min={RANGE_MIN}
                max={safeMaxValue}
                step={RANGE_STEP}
                value={safeMinValue}
                onChange={(event) =>
                  onSalaryMinChange(String(Math.min(Number(event.target.value || 0), safeMaxValue)))
                }
                placeholder="Minimum salary"
              />
            </label>

            <label className="search-field">
              <span>Maximum salary</span>
              <input
                className="input-field"
                type="number"
                min={safeMinValue}
                max={RANGE_MAX}
                step={RANGE_STEP}
                value={safeMaxValue}
                onChange={(event) =>
                  onSalaryMaxChange(String(Math.max(Number(event.target.value || 0), safeMinValue)))
                }
                placeholder="Maximum salary"
              />
            </label>
          </div>
        </section>

        <label className="toggle-switch toggle-inline jobs-toggle-field">
          <input
            type="checkbox"
            checked={fresherOnly}
            onChange={(event) => onFresherChange(event.target.checked)}
          />
          <span className="toggle-slider" aria-hidden="true" />
          <span>Fresher only</span>
        </label>

        <div className="toolbar job-search-actions">
          <button className="btn-primary" type="submit" disabled={loading}>
            {loading ? <LoadingSpinner label="Searching jobs" /> : null}
            {loading ? "Searching..." : "Search"}
          </button>
          <button className="btn-outline" type="button" disabled={loading} onClick={onClear}>
            Clear
          </button>
          <button className="btn-outline" type="button" disabled={loading} onClick={onResetAll}>
            Reset All Filters
          </button>
        </div>
      </form>
    </section>
  );
}
