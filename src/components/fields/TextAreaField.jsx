import React from "react";

export default function TextAreaField({ label, value, onChange, rows = 4, placeholder }) {
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      <textarea
        className="field__input field__textarea"
        value={value}
        onChange={onChange}
        rows={rows}
        placeholder={placeholder}
      />
    </label>
  );
}
