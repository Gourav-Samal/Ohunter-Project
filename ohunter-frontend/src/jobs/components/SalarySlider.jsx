import { useState } from "react";

export default function SalarySlider({
  min = 0,
  max = 3000000,
  value = 0,
  onChange,
}) {
  const [salary, setSalary] = useState(value);

  const handleChange = (e) => {
    const newValue = Number(e.target.value);

    setSalary(newValue);

    if (onChange) {
      onChange(newValue);
    }
  };

  return (
    <div className="salary-slider">
      <div className="salary-slider-header">
        <h4>Minimum Salary</h4>
        <span>₹ {salary.toLocaleString("en-IN")}</span>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={10000}
        value={salary}
        onChange={handleChange}
        className="salary-range"
      />
    </div>
  );
}