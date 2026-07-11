"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function EventsPage() {
const [events, setEvents] = useState([]);

useEffect(() => {
fetch("/api/events")
.then((res) => res.json())
.then((data) => setEvents(data));
}, []);

const deleteEvent = async (id: string) => {
const confirmDelete = confirm("Are you sure you want to delete this event?");
if (!confirmDelete) return;

await fetch(`/api/events/${id}`, {  
  method: "DELETE",  
});  

setEvents(events.filter((event: any) => event.id !== id));

};

return (
<div style={{ padding: "20px" }}>
<h1 style={{ color: "red" }}>THIS IS EVENTS PAGE</h1>

{events.map((event: any) => (  
    <div  
      key={event.id}  
      style={{  
        border: "1px solid #ccc",  
        padding: "10px",  
        marginBottom: "10px",  
      }}  
    >  
      <h3>{event.title}</h3>  
      <p>{event.description}</p>  
      <p>{event.location}</p>  
      <p>Price: ₹{event.price}</p>  
      <p>{new Date(event.date).toLocaleDateString()}</p>  

      <Link href="/book">  
        <button>Book Ticket</button>  
      </Link>  

      <Link href={`/edit-event/${event.id}`}>  
        <button style={{ marginLeft: "10px" }}>Edit</button>  
      </Link>  

      <button  
        onClick={() => deleteEvent(event.id)}  
        style={{  
          marginLeft: "10px",  
          background: "red",  
          color: "white",  
        }}  
      >  
        Delete  
      </button>  
    </div>  
  ))}  
</div>

);
}