"use client";
import React from "react";
import { fetchApi } from "@/utils/fetchApi";

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  category: string;
  description?: string;
}

interface AdminJobListProps {
  jobs: Job[];
  onDeleted: () => void;
}

export const AdminJobList: React.FC<AdminJobListProps> = ({
  jobs,
  onDeleted,
}) => {
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this job?")) return;
    try {
      await fetchApi(`/api/admin/jobs/${id}`, { method: "DELETE" });
      onDeleted();
    } catch (err) {
      console.error(err);
      alert("Unable to delete job");
    }
  };

  if (jobs.length === 0) {
    return <p className="text-center text-gray-500">No jobs available.</p>;
  }

  return (
    <div className="space-y-4">
      {jobs.map((job) => (
        <div
          key={job.id}
          className="p-4 bg-white rounded-lg shadow flex justify-between items-center"
        >
          <div>
            <h3 className="font-semibold">{job.title}</h3>
            <p className="text-sm text-gray-500">
              {job.company} — {job.location}
            </p>
          </div>
          <button
            className="text-red-600 hover:underline"
            onClick={() => handleDelete(job.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};
