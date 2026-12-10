import React from "react";
export default function FilterBar({ search, onSearch }) {
  return (
    <div>
      <label htmlFor="search">Kërko sipas titullit</label>
      <input id="search" type="search" value={search}
        onChange={event => onSearch(event.target.value)} />
    </div>
  );
}
