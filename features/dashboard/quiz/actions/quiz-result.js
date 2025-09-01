"use server";

import prisma from "@/prisma/prisma";
import { BIZID } from "@/utils/data/constant";

export async function getQuizResult(xitemcode, quizId, questionSet, studentId) {
  try {
    if (!quizId || !studentId) {
      throw new Error("Requested data is missing");
    }

    const result = await prisma.quiz_results.findMany({
      where: {
        bizid: BIZID,
        xitemcode,
        xstudent: Number(studentId),
        xquizsl: Number(quizId),
      },
      select: {
        xsl: true,
        xtotal_exam_mark: true,
        xtotal_correct_ans: true,
        xmarks: true,
        xitemcode: true,
        xlesson: true,
        xstatus: true,
        xresults: true,
        quizzes: {
          select: {
            quiz_questions: {
              select: {
                xsl: true,
                xquizsl: true,
                xtitle: true,
                xoptions: true,
                xmarks: true,
                xanswer: true,
              },
              where: {
                xstatus: 1,
                xitemcode,
                xquizsl: Number(quizId),
                xset: questionSet,
              },
            },
          },
        },
      },
    });

    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching quiz result:", error.message);
    return {
      success: false,
      error: "Something went wrong",
    };
  }
}