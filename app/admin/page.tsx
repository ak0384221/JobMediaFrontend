"use client";
import React, { useEffect, useState } from "react";
import { fetchApi } from "@/utils/fetchApi";
import { AdminJobForm } from "@/components/admin/AdminJobForm";
import { AdminJobList } from "@/components/admin/AdminJobList";

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  category: string;
  description?: string;
}

export default function AdminPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  const loadJobs = async () => {
    setLoading(true);
    try {
      const data = await fetchApi("/api/jobs");
      setJobs(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  return (
    <div className="py-10 px-6">
      <h1 className="text-4xl font-bold text-center mb-8">Admin Panel</h1>
      <AdminJobForm onAdd={loadJobs} />
      {loading ? (
        <p className="text-center">Loading...</p>
      ) : (
        <AdminJobList jobs={jobs} onDeleted={loadJobs} />
      )}
    </div>
  );
}
