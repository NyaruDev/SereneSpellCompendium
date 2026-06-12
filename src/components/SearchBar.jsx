import React from 'react';

export default function SearchBar({ value, onChange }) {
  return (
    <input
      className="form-control mb-3"
      placeholder="Search spells..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
