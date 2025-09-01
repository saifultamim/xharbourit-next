"use server";

import prisma from "@/prisma/prisma";
import { BIZID, QUIZ_TYPE } from "@/utils/data/constant";

export async function getContentWithQuestion(
  itemcode,
  lesson,
  quizSl,
  quizType,
  questionSet
) {
  try {
    if (!lesson) {
      throw new Error("Requested data is missing");
    }

    let condition = {
      bizid: BIZID,
      xitemcode: itemcode,
      xlesson: Number(lesson),
    };

    if (quizType === QUIZ_TYPE.FINAL) {
      condition.xsl = quizSl;
    } else {
      // Only add notIn condition if questionSet has values
      if (questionSet && Array.isArray(questionSet) && questionSet.length > 0) {
        condition.xset = { notIn: questionSet };
      }
    }

    const quizContent = await prisma.quizzes.findMany({
      orderBy: {
        xsl: "asc",
      },
      where: condition,
      select: {
        xsl: true,
        xitemcode: true,
        xlesson: true,
        xdate: true,
        xtopics: true,
        xquiz_type: true,
        xset: true,
        xquiz_mark: true,
        xpass_mark: true,
        xquiz_attempt: true,
        xquiz_time: true,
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
          },
        },
      },
      take: 1,
    });

    return { success: true, data: quizContent };
  } catch (error) {
    console.error("Error fetching content with question:", error.message);
    return {
      success: false,
      error: "Something went wrong",
    };
  }
}
