"use client";
import { useState } from "react";
import { BLOG_CATEGORY_OPTIONS } from "@/utils/data/constant";
import { useToast } from "@/components/ui/Toast";

export default function BlogFilter({ onSearch, isLoading }) {
  const [selectedCategory, setSelectedCategory] = useState("");
  const { toast } = useToast();

  const handleSearch = async (event) => {
    event.preventDefault();

    if (!selectedCategory) {
      toast.error("Please select a category");
      return;
    }

    onSearch(selectedCategory);
  };

  return (
    <form className="mb-4" onSubmit={handleSearch}>
      <div className="flex justify-center items-end w-full gap-5">
        <div className="form-group w-1/2">
          <strong className="block mb-2">
            Category <small>(Click to load)</small>
          </strong>
          <select
            className="border border-gray-400 focus:border-blue-500 rounded-md p-2 flex-1 w-full"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            disabled={isLoading}
          >
            <option value="">Select Category</option>
            {BLOG_CATEGORY_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group flex-none">
          <button
            className="border py-2 rounded-lg px-4 bg-primary text-white font-semibold disabled:opacity-50"
            type="submit"
            disabled={isLoading || !selectedCategory}
          >
            {isLoading ? "Searching..." : "Search"}
          </button>
        </div>
      </div>
    </form>
  );
}
