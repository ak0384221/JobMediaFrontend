export function JobCard() {
  return (
    <div className="p-6 border border-gray-100 rounded-xl bg-white shadow-sm hover:shadow-md transition">
      <div className="flex justify-between items-start mb-4">
        <div className="w-12 h-12 bg-gray-100 rounded-md"></div>
        <span className="px-3 py-1 border border-indigo-600 text-indigo-600 text-xs font-bold rounded">
          Full Time
        </span>
      </div>
      <h4 className="font-bold text-lg text-indigo-500">Email Marketing</h4>
      <p className="text-sm text-gray-500 mb-4">Revolut • Madrid, Spain</p>
      <p className="text-sm text-gray-400 line-clamp-2 mb-6">
        Revolut is looking for Email Marketing to help team manage...
      </p>
      <div className="flex gap-2">
        <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full">
          Marketing
        </span>
        <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
          Design
        </span>
      </div>
    </div>
  );
}
