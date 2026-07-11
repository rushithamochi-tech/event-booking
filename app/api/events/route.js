import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET all events
export async function GET() {
  try {
    const events = await prisma.event.findMany({
      orderBy: {
        date: "asc",
      },
    });

    return NextResponse.json(events);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch events" },
      { status: 500 }
    );
  }
}

// POST new event
export async function POST(request) {
  try {
    const body = await request.json();

    const event = await prisma.event.create({
      data: {
        title: body.title,
        description: "Sample Event",
        date: new Date(body.date),
        location: body.location,
        price: Number(body.price),
        tickets: 100,
      },
    });

    return NextResponse.json({
      message: "Event saved successfully",
      event,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to save event" },
      { status: 500 }
    );
  }
}