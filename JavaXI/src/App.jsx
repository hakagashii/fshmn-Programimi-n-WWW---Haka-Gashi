import React, { useState } from "react";
import { activities } from "./data.js";
import ActivityCard from "./ActivityCard.jsx";
import FilterBar from "./FilterBar.jsx";

export default function App() {
  const [search, setSearch] = useState("");
  const filtered = activities.filter(activity =>
    activity.title.toLowerCase().includes(search.trim().toLowerCase())
  );
  return (
    <main>
      <h1>Katalogu i aktiviteteve</h1>
      <FilterBar search={search} onSearch={setSearch} />
      <output aria-live="polite">Rezultate: {filtered.length}</output>
      {filtered.length === 0 ? (
        <p>Nuk u gjet asnjë aktivitet.</p>
      ) : (
        <section className="grid" aria-label="Aktivitetet">
          {filtered.map(activity => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </section>
      )}
    </main>
  );
}
