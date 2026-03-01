export function CategorySection() {
  return (
    <section className="py-24  mx-auto px-6 bg-neutral-100">
      <div className="flex justify-between items-end mb-12">
        <h2 className="md:text-4xl  text-xl font-bold text-black">
          Explore by <span className="text-blue-500">category</span>
        </h2>
        <a
          href="#"
          className="text-indigo-500 font-bold flex items-center gap-2"
        >
          Show all jobs →
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {/* Repeating Card Pattern */}
        <div className="p-8 border bg-white border-gray-100 rounded-xl hover:shadow-xl transition-all group hover:bg-indigo-600">
          <div className="w-12 h-12 bg-white text-indigo-600 rounded-lg flex items-center justify-center mb-6 text-2xl group-hover:bg-white transition-colors ">
            🚀
          </div>
          <h3 className="text-xl font-bold text-slate-900 group-hover:text-white">
            Design
          </h3>
          <p className="text-gray-400 mt-2">235 jobs available →</p>
        </div>

        {/* Active State Card */}
        <div className="p-8 bg-indigo-600 text-white rounded-xl shadow-xl">
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-6 text-2xl">
            📢
          </div>
          <h3 className="text-xl font-bold">Marketing</h3>
          <p className="text-indigo-100 mt-2">140 jobs available →</p>
        </div>

        {/* ... Add more cards following the first pattern */}
      </div>
    </section>
  );
}
