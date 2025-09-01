"use server";

import { options } from "@/lib/auth";
import prisma from "@/prisma/prisma";
import { getServerSession } from "next-auth";
import { BIZID } from "@/utils/data/constant";

export const createQuestion = async (courseCode, quesTitle, quesDesc, batch, student, date, time) => {
  const session = await getServerSession(options);

  if (!session?.user?.id) {
    return {
      success: false,
      message: "Unauthorized",
      status: 401,
    };
  }

  if (!courseCode || !quesTitle || !quesDesc) {
    return {
      success: false,
      message: "Required fields missing",
      status: 400,
    };
  }

  try {
    const createQuestion = await prisma.support_question.create({
      data: {
        bizid: BIZID,
        xitemcode: courseCode,
        xtitle: quesTitle,
        xdescription: quesDesc,
        xbatch: +batch,
        xstudent: +student,
        xdate: date,
        xtime: time,
      },
    });

    return {
      success: true,
      message: "Question created successfully",
      status: 200,
      data: createQuestion,
    };
  } catch (error) {
    console.error("create question error:", error);
    return {
      success: false,
      message: "Failed to create question",
      status: 500,
    };
  }
};
