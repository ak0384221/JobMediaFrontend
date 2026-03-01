import Link from "next/link";
import React from "react";

export interface JobCardProps {
  id: string;
  title: string;
  company: string;
  location: string;
  category: string;
}

export const JobCard: React.FC<JobCardProps> = ({
  id,
  title,
  company,
  location,
  category,
}) => {
  return (
    <Link href={`/jobs/${id}`} className="block">
      <div className="bg-white p-6 rounded-xl flex flex-col justify-between h-full border border-transparent hover:border-indigo-200 transition">
        <h4 className="font-bold text-lg text-slate-900 mb-2">{title}</h4>
        <p className="text-sm text-gray-500 mb-1">{company}</p>
        <p className="text-sm text-gray-500 mb-3">{location}</p>
        <span className="inline-block mt-auto px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-600">
          {category}
        </span>
      </div>
    </Link>
  );
};
