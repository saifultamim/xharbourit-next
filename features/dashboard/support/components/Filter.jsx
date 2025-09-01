"use client";

import React, { useState } from "react";

export const Filter = ({ filter, setFilter, counts }) => {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <main className="flex items-center justify-center mt-12 ">
      <div className="mb-4 flex flex-col md:flex-row justify-center items-center md:space-y-0 md:space-x-4">
        <div className="flex flex-wrap gap-4 justify-center">
          {[
            { label: "All", color: "red", count: counts?.all || 0 },
            { label: "Pending", color: "yellow", count: counts?.pending || 0 },
            { label: "Solved", color: "green", count: counts?.solved || 0 },
            { label: "My Post", color: "blue", count: counts?.myPost || 0 },
          ].map(({ label, color, count }) => (
            <div
              key={label}
              className={`flex items-center gap-2 px-4 py-2 border rounded-lg shadow-md cursor-pointer transition-all duration-300 font-semibold transform hover:scale-105 hover:bg-opacity-90 ${
                filter === label
                  ? `bg-${color}-500 text-white border-transparent`
                  : `border-${color}-500 text-${color}-500 bg-white`
              }`}
              onClick={() => {
                setFilter(label);
                setCurrentPage(1);
              }}
              aria-label={`Filter by ${label}`}
            >
              <span
                className={`font-bold text-lg md:text-xl lg:text-2xl ${
                  filter === label ? "animate-pulse" : ""
                }`}
              >
                {count || 0}
              </span>
              <span className="text-sm sm:text-base">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

Filter.displayName = "Filter";
