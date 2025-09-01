import Exam from "@/features/dashboard/exam/components/Exam";
import { ExamViewType } from "@/utils/data/constant";
import { Suspense } from "react";

const fetchExam = async (id) => {
  try {
    const result = await getExamAction(id, ExamViewType.START);
    return result;
  } catch (error) {
    return {
      success: false,
      errorType: "FETCH_ERROR",
      message: "Failed to fetch exam",
    };
  }
};

const fetchQuestions = async (exam) => {
  await apiDelay();

  try {
  } catch (error) {
    return {
      success: false,
      data: null,
      error: "Failed to fetch questions",
    };
  }
};

export default function SpecificExamPage({ params }) {
  const id = 1001;
  const examId = Number(id);

  if (isNaN(examId) || examId <= 0) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      <Suspense fallback={<div className="text-gray-600">Loading Exam...</div>}>
        <Exam fetchExam={() => fetchExam(examId)} />
      </Suspense>
    </div>
  );
}
