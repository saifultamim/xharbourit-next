/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { Icons } from "@/components/Icon";
import {
  fetchBatches,
  fetchHomeworkBatches,
} from "@/actions/studentCoursesAction";
import { useSession } from "next-auth/react";
import { useState, useCallback, useTransition } from "react";
import { studentService } from "@/services/student.service";

const HomeworkFilter = ({ studentEnrollCourses, studentId, onSearch }) => {
  const { data } = useSession();
  const [isPending, startTransition] = useTransition();
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedBatch, setSelectedBatch] = useState("");
  const [batches, setBatches] = useState([]);
  const [isFetching, setIsFetching] = useState(false);

  const handleCourseChange = useCallback(async (courseId) => {
    setSelectedCourse(courseId);
    setSelectedBatch("");

    if (!courseId) {
      setBatches([]);
      return;
    }

    setIsFetching(true);
    try {
      const result = await fetchBatches(courseId);
      if (result.success) {
        setBatches(result.batches);
        setSelectedBatch(result.batches?.id || "");
      } else {
        console.error("Error fetching batches:", result.error);
        setBatches([]);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setBatches([]);
    } finally {
      setIsFetching(false);
    }
  }, []);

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
        className="bg-primary text-white px-4 py-2 rounded-md disabled:opacity-50"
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

export default HomeworkFilter;
