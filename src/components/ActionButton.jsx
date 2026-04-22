import React from "react";

export default function ActionButton({ children, onClick, variant = "primary", disabled = false, icon: Icon }) {
  return (
    <button
      className={`btn btn--${variant}`}
      disabled={disabled}
      onClick={onClick}
      type="button"
    >
      {Icon ? <Icon size={16} /> : null}
      {children}
    </button>
  );
}
