"use server";

import { options } from "@/lib/auth";
import prisma from "@/prisma/prisma";
import { getServerSession } from "next-auth";
import { BIZID } from "@/utils/data/constant";

export const updateQuestion = async (
  quesId,
  courseCode,
  quesTitle,
  quesDesc
) => {
  const session = await getServerSession(options);

  if (!session?.user?.id) {
    return {
      success: false,
      message: "Unauthorized",
      status: 401,
    };
  }

  try {
    const updateQuestion = await prisma.support_question.update({
      where: {
        xquesid: quesId,
      },
      data: {
        bizid: BIZID,
        xitemcode: courseCode,
        xtitle: quesTitle,
        xdescription: quesDesc,
      },
    });

    return {
      success: true,
      message: "Question updated successfully",
      status: 200,
      data: updateQuestion,
    };
  } catch (error) {
    console.error("update question error:", error);
    return {
      success: false,
      message: "Failed to update question",
      status: 500,
    };
  }
};
