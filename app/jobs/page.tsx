"use client";
import React, { useEffect, useState } from "react";
import { fetchApi } from "@/utils/fetchApi";
import { JobList, Job } from "@/components/jobs/JobList";
import { SearchFilter } from "@/components/jobs/SearchFilter";

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filtered, setFiltered] = useState<Job[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  // read query params when client side
  useEffect(() => {
    if (typeof window !== "undefined") {
      const searchParams = new URLSearchParams(window.location.search);
      const s = searchParams.get("search") || "";
      const loc = searchParams.get("location") || "";
      if (s) setSearch(s);
      if (loc) setLocation(loc);
    }
  }, []);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchApi("/api/jobs");
        setJobs(data);
        setFiltered(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  useEffect(() => {
    let tmp = [...jobs];
    if (search) {
      tmp = tmp.filter((j) =>
        j.title.toLowerCase().includes(search.toLowerCase()),
      );
    }
    if (category) {
      tmp = tmp.filter((j) => j.category === category);
    }
    if (location) {
      tmp = tmp.filter((j) => j.location === location);
    }
    setFiltered(tmp);
  }, [search, category, location, jobs]);

  const categories = Array.from(new Set(jobs.map((j) => j.category)));
  const locations = Array.from(new Set(jobs.map((j) => j.location)));

  return (
    <div className="py-10 px-6">
      <h1 className="text-4xl font-bold text-center mb-8">Job Listings</h1>
      <SearchFilter
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        location={location}
        onLocationChange={setLocation}
        categories={categories}
        locations={locations}
      />
      {loading ? (
        <p className="text-center">Loading...</p>
      ) : (
        <JobList jobs={filtered} />
      )}
    </div>
  );
}
