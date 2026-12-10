import React from "react";
export default function ActivityCard({ activity }) {
  return (
    <article className="card">
      <h2>{activity.title}</h2>
      <p>Kategoria: {activity.category}</p>
      <p>Çmimi: {activity.price === 0 ? "Falas" : `${activity.price} €`}</p>
      <p>Vende të lira: {activity.places}</p>
    </article>
  );
}
