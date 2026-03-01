import { NextResponse } from "next/server";
import { jobs, Job } from "./data"; // shared in-memory store

export async function GET(request: Request) {
  return NextResponse.json(jobs);
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const id = String(jobs.length + 1);
    const newJob: Job = { id, ...(data as Omit<Job, "id">) };
    jobs.push(newJob);
    return NextResponse.json(newJob, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
}
