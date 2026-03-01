import { NextResponse } from "next/server";
import { jobs } from "../jobs/data";

export async function GET(
  request: Request,
  { params }: { params: { id: string } },
) {
  const job = jobs.find((j) => j.id === params.id);
  if (!job) {
    return NextResponse.json({ error: "Job not found" }, { status: 404 });
  }
  return NextResponse.json(job);
}
