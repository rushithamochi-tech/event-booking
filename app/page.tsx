export default function Home() {
  return (
    <main style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>🎉 Event Booking System</h1>

      <p>Welcome to the Event Booking Application.</p>

      <hr />

      <ul>
        <li>
          <a href="/add-event">➕ Add Event</a>
        </li>

        <li>
          <a href="/events">📅 View Events</a>
        </li>

        <li>
          <a href="/book">🎟 Book Event</a>
        </li>
      </ul>
    </main>
  );
}