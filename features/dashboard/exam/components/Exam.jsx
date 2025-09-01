import Breadcrumb from "@/components/ui/Breadcrumb";
import { ExamTimerCountdown } from "./ExamTimerCountDown";
import { ValidationAlerts } from "./ValidationAlerts";
import Card from "@/components/ui/card/Card";
import CardContent from "@/components/ui/card/CardContent";
import { Suspense } from "react";
import ExamQuestions from "./ExamQuestions";

const Exam = () => {
  const result = {
    success: true,
    exam: [
      {
        xexammstsl: "EX12345",
        xbatch: "Batch A",
        xitemcode: "ITM101",
        xlessonno: "L01",
        xset: "Set-1",
        examtype: "MCQ",
        passmark: 40,
        xdate: "2025-07-01",
        xstarttime: "10:00",
        xendtime: "11:00",
        xenddate: "2025-07-01",
      },
    ],
  };
  return (
    <>
      {/* Countdown */}
      <ExamTimerCountdown exam={result.exam} />

      {/* Breadcrumb always at the top */}
      <Breadcrumb crumb="Exam" />

      {!result.success && result.errorType !== undefined ? (
        <ValidationAlerts type={result.errorType} message={result.message} />
      ) : (
        <>
          <Card className="mb-5">
            <CardContent>
              <div className="flex items-center">
                <h1 className="text-sm md:text-xl font-semibold text-gray-700">
                  Lecture: {result.exam?.seitem?.xdesc}
                </h1>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Suspense
                fallback={
                  <div className="text-gray-600">Loading Questions...</div>
                }
              >
                <ExamQuestions
                  fetchQuestions={() => fetchQuestions(result.exam)}
                  exam={result.exam}
                />
              </Suspense>
            </CardContent>
          </Card>
        </>
      )}
    </>
  );
};

export default Exam;
