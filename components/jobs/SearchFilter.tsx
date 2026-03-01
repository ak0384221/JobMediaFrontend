import React from "react";

interface SearchFilterProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: string;
  onCategoryChange: (value: string) => void;
  location: string;
  onLocationChange: (value: string) => void;
  categories: string[];
  locations: string[];
}

export const SearchFilter: React.FC<SearchFilterProps> = ({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  location,
  onLocationChange,
  categories,
  locations,
}) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      <input
        type="text"
        placeholder="Search jobs..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="flex-1 px-4 py-2 border rounded-md focus:outline-none"
      />
      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="px-4 py-2 border rounded-md focus:outline-none"
      >
        <option value="">All Categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <select
        value={location}
        onChange={(e) => onLocationChange(e.target.value)}
        className="px-4 py-2 border rounded-md focus:outline-none"
      >
        <option value="">All Locations</option>
        {locations.map((l) => (
          <option key={l} value={l}>
            {l}
          </option>
        ))}
      </select>
    </div>
  );
};
