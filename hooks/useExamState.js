"use client";
import { useCallback, useState } from "react";
import { getExamInfo } from "@/features/dashboard/exam/actions/exam-info";

export const useExamState = () => {
  const [examState, setExamState] = useState({
    regularExams: [],
    reexams: [],
    isLoading: false,
    hasSearched: false,
    error: null,
  });

  const handleSearch = useCallback(async (filters) => {
    if (
      !filters?.courseId ||
      !filters?.batchId ||
      !filters?.lessonId ||
      !filters?.studentId
    ) {
      return;
    }

    try {
      setExamState((prev) => ({
        ...prev,
        isLoading: true,
        error: null,
      }));

      const result = await getExamInfo(
        filters.courseId,
        filters.batchId,
        filters.lessonId,
        filters.studentId
      );

      if (result?.success) {
        setExamState({
          regularExams: result.data?.regularExams || [],
          reexams: result.data?.reexams || [],
          isLoading: false,
          hasSearched: true,
          error: null,
        });
      } else {
        console.error("Failed to fetch exam information:", result?.message);
        setExamState({
          regularExams: [],
          reexams: [],
          isLoading: false,
          hasSearched: true,
          error: result?.message || "Failed to fetch exam information",
        });
      }
    } catch (error) {
      console.error("Error fetching exam information:", error);
      setExamState((prev) => ({
        ...prev,
        regularExams: [],
        reexams: [],
        isLoading: false,
        hasSearched: true,
        error:
          error instanceof Error
            ? error.message
            : "An error occurred while searching",
      }));
    }
  }, []);

  return {
    examState,
    handleSearch,
  };
};
