import React from "react";
import { JobCard } from "./JobCard";

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  category: string;
  description?: string;
}

interface JobListProps {
  jobs: Job[];
}

export const JobList: React.FC<JobListProps> = ({ jobs }) => {
  if (jobs.length === 0) {
    return <p className="text-center text-gray-500">No jobs found.</p>;
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          id={job.id}
          title={job.title}
          company={job.company}
          location={job.location}
          category={job.category}
        />
      ))}
    </div>
  );
};
