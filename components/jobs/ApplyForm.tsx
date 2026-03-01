"use client";
import React, { useState } from "react";
import { fetchApi } from "@/utils/fetchApi";

interface ApplyFormProps {
  jobId: string;
}

export const ApplyForm: React.FC<ApplyFormProps> = ({ jobId }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [resumeLink, setResumeLink] = useState("");
  const [coverNote, setCoverNote] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetchApi("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          job_id: jobId,
          name,
          email,
          resume_link: resumeLink,
          cover_note: coverNote,
        }),
      });
      setStatus("Application submitted successfully!");
      setName("");
      setEmail("");
      setResumeLink("");
      setCoverNote("");
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      setStatus(message || "Failed to submit");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow mt-8"
    >
      <h2 className="text-2xl font-bold mb-4">Apply Now</h2>
      {status && <p className="mb-4 text-green-600">{status}</p>}
      <div className="flex flex-col gap-4">
        <input
          className="border px-3 py-2 rounded-md"
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          className="border px-3 py-2 rounded-md"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          className="border px-3 py-2 rounded-md"
          type="url"
          placeholder="Resume link (URL)"
          value={resumeLink}
          onChange={(e) => setResumeLink(e.target.value)}
          required
        />
        <textarea
          className="border px-3 py-2 rounded-md"
          placeholder="Cover note"
          value={coverNote}
          onChange={(e) => setCoverNote(e.target.value)}
          rows={4}
          required
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white py-2 px-4 rounded-md font-bold"
        >
          Submit Application
        </button>
      </div>
    </form>
  );
};
