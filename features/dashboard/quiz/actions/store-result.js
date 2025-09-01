"use server";

import prisma from "@/prisma/prisma";
import { BIZID } from "@/utils/data/constant";

export async function storeQuizResult(requestedData) {
  try {
    if (!requestedData) {
      throw new Error("Requested data is missing");
    }

    const { xstudent, xlesson } = requestedData.data;
    const isPassed = requestedData.isPassed;

    // Check if the next lesson exists
    const nextLesson = await prisma.student_recorded_videos.findFirst({
      where: {
        bizid: BIZID,
        xstudent: xstudent,
        xserial: requestedData.lessonSerial + 1,
      },
      select: {
        xlesson: true,
      },
    });

    const transactionArray = [
      prisma.quiz_results.create({
        data: requestedData.data,
        select: {
          xsl: true,
          xstudent: true,
          xresults: true,
          xtotal_exam_mark: true,
          xtotal_correct_ans: true,
          xmarks: true,
          xstatus: true,
          quizzes: {
            select: {
              quiz_questions: true,
            },
          },
        },
      }),
      prisma.student_recorded_videos.update({
        where: {
          bizid_xstudent_xlesson: {
            bizid: BIZID,
            xstudent: xstudent,
            xlesson: xlesson,
          },
        },
        data: {
          has_passed_quiz: isPassed,
        },
      }),
    ];

    if (nextLesson) {
      transactionArray.push(
        prisma.student_recorded_videos.update({
          where: {
            bizid_xstudent_xlesson: {
              bizid: BIZID,
              xstudent: xstudent,
              xlesson: nextLesson.xlesson,
            },
          },
          data: {
            prev_passed_quiz: isPassed,
          },
        })
      );
    }

    const [result, updateStudentRecordedVideo] = await prisma.$transaction(
      transactionArray
    );

    return {
      success: true,
      message: "Result stored successfully.",
      data: result,
    };
  } catch (error) {
    console.error("Error storing quiz result:", error.message);
    return {
      success: false,
      error: "Something went wrong",
    };
  }
}