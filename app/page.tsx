import { CategorySection } from "@/components/category";
import { CallToAction } from "@/components/CTAbanner";
import { JobCard } from "@/components/featuredJob";
import { Hero } from "@/components/hero";
import { LatestJobs } from "@/components/latestJob";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Hero />
      <CategorySection />
      <div className="flex justify-between items-end mb-12 px-4">
        <h2 className="md:text-4xl  text-xl font-bold text-black">
          Featured <span className="text-blue-500">jobs</span>
        </h2>
        <a
          href="/jobs"
          className="text-indigo-500 font-bold flex items-center gap-2"
        >
          Show all jobs →
        </a>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        <JobCard /> <JobCard />
        <JobCard />
        <JobCard />
        <JobCard />
      </div>
      <CallToAction />
      <LatestJobs />
    </>
  );
}
