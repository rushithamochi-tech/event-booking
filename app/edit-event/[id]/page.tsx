"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditEventPage() {
  const { id } = useParams();
  const router = useRouter();

  const [event, setEvent] = useState({
    title: "",
    location: "",
    date: "",
    price: "",
  });

  useEffect(() => {
    fetch(`/api/events/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setEvent({
          title: data.title,
          location: data.location,
          date: data.date.split("T")[0],
          price: data.price,
        });
      });
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();

    await fetch(`/api/events/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(event),
    });

    alert("Event updated successfully!");
    router.push("/events");
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Edit Event</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={event.title}
          onChange={(e) => setEvent({ ...event, title: e.target.value })}
        />
        <br /><br />

        <input
          placeholder="Location"
          value={event.location}
          onChange={(e) => setEvent({ ...event, location: e.target.value })}
        />
        <br /><br />

        <input
          type="date"
          value={event.date}
          onChange={(e) => setEvent({ ...event, date: e.target.value })}
        />
        <br /><br />

        <input
          type="number"
          value={event.price}
          onChange={(e) => setEvent({ ...event, price: e.target.value })}
        />
        <br /><br />

        <button type="submit">Update Event</button>
      </form>
    </div>
  );
}