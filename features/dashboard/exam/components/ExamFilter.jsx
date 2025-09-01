"use client";
import { Icons } from "@/components/Icon";
import { useState, useCallback, useTransition } from "react";
import { RiLoader2Line } from "react-icons/ri";
import { fetchBatches, fetchLessons } from "@/actions/studentCoursesAction";

const ExamFilter = ({ studentEnrollCourses, studentId, onSearch }) => {
  const [isPending, startTransition] = useTransition();
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedBatch, setSelectedBatch] = useState([]);
  const [selectedLesson, setSelectedLesson] = useState([]);
  const [batches, setBatches] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [isFetchingLessons, setIsFetchingLessons] = useState(false);

  const handleCourseChange = useCallback(async (courseId) => {
    setSelectedCourse(courseId);
    setSelectedBatch("");
    setSelectedLesson("");

    if (!courseId) {
      setBatches([]);
      setLessons([]);
      return;
    }

    setIsFetching(true);
    setIsFetchingLessons(true);
    
    try {
      // Fetch batches and lessons in parallel
      const [batchResult, lessonResult] = await Promise.all([
        fetchBatches(courseId),
        fetchLessons(courseId)
      ]);
      
      if (batchResult.success) {
        setBatches(batchResult.batches);
      } else {
        console.error("Error fetching batches:", batchResult.error);
        setBatches([]);
      }
      
      if (lessonResult.success) {
        setLessons(lessonResult.lessons);
      } else {
        console.error("Error fetching lessons:", lessonResult.error);
        setLessons([]);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setBatches([]);
      setLessons([]);
    } finally {
      setIsFetching(false);
      setIsFetchingLessons(false);
    }
  }, []);

  const handleSearch = useCallback(() => {
    if (!selectedCourse || !selectedBatch || !selectedLesson) return;

    startTransition(() => {
      onSearch({
        courseId: selectedCourse,
        batchId: selectedBatch,
        lessonId: selectedLesson,
        studentId: studentId,
      });
    });
  }, [selectedCourse, selectedBatch, selectedLesson, studentId, onSearch]);

  return (
    <form>
      <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
        <div className="flex-1 w-full">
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
        <div className="flex-1 w-full">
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
                <RiLoader2Line className="h-5 w-5 text-gray-400 animate-spin" />
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 w-full">
          <label className="text-sm text-gray-500 font-semibold mb-1">
            Lesson
          </label>
          <div className="relative">
            <select
              className={`w-full p-2 border rounded-md bg-white ${
                isFetchingLessons ? "text-gray-400" : ""
              }`}
              value={selectedLesson}
              disabled={!selectedCourse || isFetchingLessons}
              onChange={(e) => setSelectedLesson(e.target.value)}
            >
              <option value="">-select-</option>
              {lessons.map((lesson) => (
                <option key={lesson.xlesson} value={lesson.xlesson}>
                  {lesson.xdesc}
                </option>
              ))}
            </select>
            {isFetchingLessons && (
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
        disabled={
          !selectedCourse || !selectedBatch || !selectedLesson || isPending
        }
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

export default ExamFilter;
