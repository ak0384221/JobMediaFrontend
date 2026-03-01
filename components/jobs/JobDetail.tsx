import React from "react";

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  category: string;
  description: string;
}

interface JobDetailProps {
  job: Job;
}

export const JobDetail: React.FC<JobDetailProps> = ({ job }) => {
  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow">
      <h1 className="text-3xl font-bold mb-2">{job.title}</h1>
      <p className="text-gray-600 mb-1">{job.company}</p>
      <p className="text-gray-600 mb-4">{job.location}</p>
      <span className="inline-block mb-4 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-600">
        {job.category}
      </span>
      <div className="prose">
        <p>{job.description}</p>
      </div>
    </div>
  );
};
