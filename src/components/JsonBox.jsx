import React from "react";

export default function JsonBox({ title, data }) {
  if (!data) return null;

  return (
    <div className="json-box">
      <div className="json-box__title">{title}</div>
      <pre className="json-box__content">{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
