import React from "react";

export function NumberField({ label, value, onChange }) {
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      <input
        className="field__input"
        value={value}
        onChange={onChange}
        type="number"
        step="0.01"
      />
    </label>
  );
}
