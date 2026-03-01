import { NextResponse } from "next/server";

// in-memory store for applications (for placeholder)
const applications: any[] = [];

export async function POST(request: Request) {
  try {
    const data = await request.json();
    // expected { job_id, name, email, resume_link, cover_note }
    applications.push(data);
    console.log("New application received", data);
    return NextResponse.json({ success: true }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
}
