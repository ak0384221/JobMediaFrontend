export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1">
          <h2 className="text-white text-xl font-bold mb-6">QuickHire</h2>
          <p className="text-sm leading-relaxed mb-6">
            Great platform for the job seeker that passionate about startups.
            Find your dream job easier.
          </p>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">About</h4>
          <ul className="space-y-4 text-sm">
            <li>Companies</li>
            <li>Pricing</li>
            <li>Terms</li>
            <li>Advice</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Resources</h4>
          <ul className="space-y-4 text-sm">
            <li>Help Docs</li>
            <li>Guide</li>
            <li>Updates</li>
            <li>Contact Us</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Get job notifications</h4>
          <p className="text-sm mb-4">
            The latest job news, articles, sent to your inbox weekly.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Email Address"
              className="bg-white px-4 py-2 w-full text-sm outline-none"
            />
            <button className="bg-indigo-600 text-white px-4 py-2 text-sm font-bold">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
        <p>2021 @ QuickHire. All rights reserved.</p>
        <div className="flex gap-4">
          <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center">
            f
          </div>
          <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center">
            ig
          </div>
          <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center">
            tw
          </div>
        </div>
      </div>
    </footer>
  );
}
