export function CallToAction() {
  return (
    <section className="px-6 py-12 max-w-7xl mx-auto ">
      <div className="bg-indigo-600 rounded-xl overflow-hidden flex flex-col md:flex-row items-center ">
        <div className="p-12 md:w-1/2 z-10">
          <h2 className="text-4xl font-bold text-white mb-4">
            Start posting <br /> jobs today
          </h2>
          <p className="text-indigo-100 mb-8">
            Start posting jobs for only $10.
          </p>
          <button className="bg-white text-indigo-600 font-bold px-8 py-3 rounded shadow-lg hover:bg-slate-50">
            Sign Up For Free
          </button>
        </div>
        <div className="md:w-1/2 p-6 ab">
          {/* Dashboard Preview Image */}
          <div className="bg-white/10 p-2 rounded-lg backdrop-blur-sm border border-white/20 h-4/5"></div>
        </div>
      </div>
    </section>
  );
}
