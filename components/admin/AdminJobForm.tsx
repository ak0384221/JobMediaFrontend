"use client";
import React, { useState } from "react";
import { fetchApi } from "@/utils/fetchApi";

interface AdminJobFormProps {
  onAdd: () => void;
}

export const AdminJobForm: React.FC<AdminJobFormProps> = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetchApi("/api/admin/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          company,
          location,
          category,
          description,
        }),
      });
      setStatus("Job added successfully");
      setTitle("");
      setCompany("");
      setLocation("");
      setCategory("");
      setDescription("");
      onAdd();
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      setStatus(message || "Failed to add job");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg shadow mb-8"
    >
      <h2 className="text-2xl font-bold mb-4">Add New Job</h2>
      {status && <p className="mb-4 text-green-600">{status}</p>}
      <div className="flex flex-col gap-4">
        <input
          type="text"
          className="border px-3 py-2 rounded-md"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="text"
          className="border px-3 py-2 rounded-md"
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          required
        />
        <input
          type="text"
          className="border px-3 py-2 rounded-md"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />
        <input
          type="text"
          className="border px-3 py-2 rounded-md"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />
        <textarea
          className="border px-3 py-2 rounded-md"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          required
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white py-2 px-4 rounded-md font-bold"
        >
          Add Job
        </button>
      </div>
    </form>
  );
};
