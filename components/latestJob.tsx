export function LatestJobs() {
  const jobs = Array(8).fill({
    title: "Social Media Assistant",
    company: "Nomad • Paris, France",
    tags: ["Full Time", "Marketing", "Design"],
  });

  return (
    <section className="py-20 bg-slate-50 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900">
            Latest <span className="text-blue-500">jobs open</span>
          </h2>
          <a href="#" className="text-indigo-600 font-bold text-sm">
            Show all jobs →
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {jobs.map((job, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl flex items-center gap-6 border border-transparent hover:border-indigo-200 transition"
            >
              <div className="w-14 h-14 bg-emerald-50 rounded-lg shrink-0 flex items-center justify-center text-2xl">
                🟢
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-lg text-slate-900">
                  {job.title}
                </h4>
                <p className="text-sm text-gray-500 mb-3">{job.company}</p>
                <div className="flex gap-2">
                  {job.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                        tag === "Full Time"
                          ? "text-emerald-500 bg-emerald-50"
                          : "text-orange-400 border border-orange-100"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
