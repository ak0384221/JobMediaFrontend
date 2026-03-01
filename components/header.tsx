import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white  mx-auto">
      <div className="flex items-center gap-8">
        <h1 className="text-2xl font-black text-indigo-900">
          <Link href="/">QuickHire</Link>
        </h1>
        <div className="hidden md:flex gap-6 text-gray-500 font-medium text-sm">
          <Link href="/jobs" className="hover:text-indigo-600">
            Find Jobs
          </Link>
          <Link href="/admin" className="hover:text-indigo-600">
            Admin
          </Link>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="text-indigo-600 font-bold px-4 py-2 cursor-pointer hover:bg-neutral-100 transition-colors rounded-md">
          Login
        </button>
        <button className="bg-indigo-600 text-white px-6 py-2 rounded-md font-bold cursor-pointer">
          Sign Up
        </button>
      </div>
    </nav>
  );
}
