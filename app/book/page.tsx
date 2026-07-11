"use client";

export default function BookPage() {
  function handleBooking() {
    alert("Booking Confirmed!");
  }

  return (
    <div>
      <h1>Book Ticket</h1>

      <input type="text" placeholder="Enter your name" />
      <br />
      <br />

      <input type="email" placeholder="Enter your email" />
      <br />
      <br />

      <button onClick={handleBooking}>
        Confirm Booking
      </button>
    </div>
  );
}