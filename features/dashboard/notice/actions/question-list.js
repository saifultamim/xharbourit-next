"use server";

import { options } from "@/lib/auth";
import prisma from "@/prisma/prisma";
import { getServerSession } from "next-auth";
import { BIZID } from "@/utils/data/constant";

export const getQuestionList = async (studentId, courseCode) => {
  const session = await getServerSession(options);

  if (!session?.user?.id) {
    return {
      success: false,
      message: "Unauthorized",
      status: 401,
    };
  }

  try {
    const questionList = await prisma.support_question.findMany({
      orderBy: {
        xquesid: "desc",
      },
      select: {
        xquesid: true,
        xdate: true,
        xtime: true,
        xtitle: true,
        xdescription: true,
        xitemcode: true,
        xanswer: true,
      },
      where: {
        bizid: BIZID,
        xstudent: +studentId,
        xitemcode: courseCode.toString(),
      },
    });

    return {
      success: true,
      message: "Question list fetched successfully",
      status: 200,
      data: questionList,
    };
  } catch (error) {
    console.error("get question list error:", error);
    return {
      success: false,
      message: "Failed to get question list",
      status: 500,
    };
  }
};
