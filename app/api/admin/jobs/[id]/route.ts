import { NextResponse } from "next/server";
import { jobs } from "../../jobs/data";

// delete job by id
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } },
) {
  const index = jobs.findIndex((j) => j.id === params.id);
  if (index === -1) {
    return NextResponse.json({ error: "Job not found" }, { status: 404 });
  }
  jobs.splice(index, 1);
  return NextResponse.json({ success: true });
}
