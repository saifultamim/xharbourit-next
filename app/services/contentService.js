import { updateWatchTime } from "@/features/dashboard/recorded-video/actions/update-watch-time";
import { getAttendedExamSet } from "@/features/dashboard/quiz/actions/attended-exam-set";
import { getQuizResult } from "@/features/dashboard/quiz/actions/quiz-result";
import { getContentWithQuestion } from "@/features/dashboard/quiz/actions/content-with-question";

export const updateVideoWatchTime = async (
  currentContent,
  watchPercent,
  studentId
) => {
  try {
    return await updateWatchTime(
      currentContent?.xsl,
      currentContent?.xitemcode,
      watchPercent ? watchPercent : currentContent?.xwatch_time,
      studentId,
      currentContent?.xserial
    );
  } catch (error) {
    console.error("Error updating watch time:", error);
    throw error;
  }
};

export const getAttendedExamDetails = async (itemcode, lesson, studentId) => {
  try {
    return await getAttendedExamSet(itemcode, lesson, studentId);
  } catch (error) {
    console.error("Error getting attended exam details:", error);
    throw error;
  }
};

export const getQuizResultDetails = async (
  itemcode,
  quizId,
  questionSet,
  studentId
) => {
  try {
    return await getQuizResult(itemcode, quizId, questionSet, studentId);
  } catch (error) {
    console.error("Error getting quiz result:", error);
    throw error;
  }
};

export const getNewQuizDetailWithQuestion = async (
  itemcode,
  lesson,
  quizSl,
  quizType,
  questionSet
) => {
  try {
    return await getContentWithQuestion(
      itemcode,
      lesson,
      quizSl,
      quizType,
      questionSet
    );
  } catch (error) {
    console.error("Error getting new quiz detail:", error);
    throw error;
  }
};
