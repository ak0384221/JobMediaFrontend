"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function Hero() {
  const router = useRouter();
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (keyword) params.set("search", keyword);
    if (location) params.set("location", location);
    router.push(`/jobs?${params.toString()}`);
  };

  return (
    <section className="bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-32 grid lg:grid-cols-2">
        <div className="z-10">
          <h1 className="text-7xl font-bold leading-tight text-slate-900">
            Discover <br /> more than <br />
            <span className="text-blue-500 relative inline-block">
              5000+ Jobs
            </span>
          </h1>
          <p className="mt-8 text-gray-500 text-lg max-w-md leading-relaxed">
            Great platform for the job seeker that searching for new career
            heights and passionate about startups.
          </p>

          {/* Search Bar Container */}
          <div className="mt-12 flex flex-col md:flex-row bg-white  shadow-2xl rounded-lg  py-3">
            <div className="flex-1 px-4  flex items-center border-b md:border-b-0 md:border-r border-gray-100">
              <span className="mr-2">🔍</span>
              <input
                type="text"
                placeholder="Job title or keyword"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="w-full outline-none placeholder:text-neutral-400 py-3 text-sm border border-transparent focus:border-indigo-500 px-2 text-neutral-800"
              />
            </div>
            <div className="flex-1 px-4  flex items-center">
              <span className="mr-2">📍</span>
              <input
                type="text"
                placeholder="Florence, Italy"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full outline-none text-sm placeholder:text-neutral-400  border border-transparent focus:border-indigo-500 px-2 py-3 text-neutral-800"
              />
            </div>
            <button
              onClick={handleSearch}
              className="bg-indigo-600 text-white py-3 px-8 rounded-md font-bold mt-1 text-sm"
            >
              Search my job
            </button>
          </div>
        </div>

        <div className="hidden lg:block relative">
          {/* Replace with actual image path */}
          <Image
            src="/Man.png" // Must be from public folder
            alt="Happy worker"
            width={500}
            height={500} // Required (or use fill)
            className="absolute right-0 -bottom-32 z-10"
          />
          {/* Background Decorative Shapes */}
          <div className="absolute top-0 right-0 w-96 h-96 border border-indigo-100 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
