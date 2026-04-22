import React from "react";

export default function InputField({ label, value, onChange, type = "text", placeholder }) {
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      <input
        className="field__input"
        value={value}
        onChange={onChange}
        type={type}
        placeholder={placeholder}
      />
    </label>
  );
}
