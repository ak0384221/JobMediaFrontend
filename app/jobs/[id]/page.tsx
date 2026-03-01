import { JobDetail } from "@/components/jobs/JobDetail";
import { ApplyForm } from "@/components/jobs/ApplyForm";
import { fetchApi } from "@/utils/fetchApi";

interface Props {
  params: { id: string };
}

export default async function JobDetailPage({ params }: Props) {
  let job;
  try {
    job = await fetchApi(`/api/jobs/${params.id}`);
  } catch (err) {
    // Not found or error
    return (
      <div className="py-10 px-6 text-center">
        <p className="text-red-600">Job not found.</p>
      </div>
    );
  }

  return (
    <div className="py-10 px-6">
      <JobDetail job={job} />
      <ApplyForm jobId={job.id} />
    </div>
  );
}
