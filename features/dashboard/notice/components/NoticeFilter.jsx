/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { fetchBatches } from "@/actions/studentCoursesAction";
import { Icons } from "@/components/Icon";
import { useState, useCallback, useTransition } from "react";

const NoticeFilter = ({ studentEnrollCourses, studentId, onSearch }) => {
  const [isPending, startTransition] = useTransition();
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedBatch, setSelectedBatch] = useState("");
  const [isFetching, setIsFetching] = useState(false);
  const [batches, setBatches] = useState([]);

  const handleCourseChange = useCallback(
    async (selectedCourse) => {
      setSelectedCourse(selectedCourse);
      setSelectedBatch("");

      if (!selectedCourse) {
        setBatches([]);
        return;
      }

      setIsFetching(true);
      try {
        const result = await fetchBatches(selectedCourse);
        setBatches(result.batches || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsFetching(false);
      }
    },
    [selectedCourse]
  );

  const handleSearch = useCallback(() => {
    if (!selectedCourse || !selectedBatch) return;

    startTransition(() => {
      onSearch({
        courseId: selectedCourse,
        batchId: selectedBatch,
        studentId: studentId,
      });
    });
  }, [selectedCourse, selectedBatch, onSearch]);

  return (
    <form>
      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1">
          <label className="text-sm text-gray-500 font-semibold mb-1">
            Course
          </label>
          <select
            className="w-full p-2 border rounded-md bg-white"
            onChange={(e) => handleCourseChange(e.target.value)}
          >
            <option value="">-select course-</option>
            {studentEnrollCourses?.map((course) => (
              <option key={course.xitemcode} value={course.xitemcode}>
                {course?.xdesc}
              </option>
            ))}
          </select>
        </div>
        <div className="flex-1">
          <label className="text-sm text-gray-500 font-semibold mb-1">
            Batch
          </label>
          <div className="relative">
            <select
              className={`w-full p-2 border rounded-md bg-white ${
                isFetching ? "text-gray-400" : ""
              }`}
              value={selectedBatch}
              disabled={!selectedCourse || isFetching}
              onChange={(e) => setSelectedBatch(e.target.value)}
            >
              <option value="">-select-</option>
              {batches.map((batch) => (
                <option key={batch.id} value={batch.id}>
                  {batch.xbatchname}
                </option>
              ))}
            </select>
            {isFetching && (
              <div className="absolute top-1/2 right-4 transform -translate-y-1/2">
                <Icons.loader className="h-5 w-5 text-gray-400 animate-spin" />
              </div>
            )}
          </div>
        </div>
      </div>

      <button
        className="bg-primary text-white px-4 py-2 rounded-md  disabled:opacity-50"
        onClick={handleSearch}
        disabled={!selectedCourse || !selectedBatch || isPending}
      >
        {isPending ? (
          <p className="flex items-center">
            <Icons.loader className="mr-2 h-4 w-4 animate-spin" />
            Searching...
          </p>
        ) : (
          "Search"
        )}
      </button>
    </form>
  );
};

export default NoticeFilter;
