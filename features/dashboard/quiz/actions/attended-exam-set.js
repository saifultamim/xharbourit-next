"use server";

import prisma from "@/prisma/prisma";
import { BIZID } from "@/utils/data/constant";

export async function getAttendedExamSet(xitemcode, lesson, studentId) {
  try {
    const attendedExamSet = await prisma.quiz_results.findMany({
      where: {
        bizid: BIZID,
        xitemcode,
        xstudent: Number(studentId),
        xlesson: Number(lesson),
      },
      select: {
        xset: true,
        xquizsl: true,
        xstatus: true,
        xlesson: true,
      },
    });

    return { success: true, data: attendedExamSet };
  } catch (error) {
    console.error("Error fetching attended exam set:", error.message);
    return {
      success: false,
      error: "Something went wrong",
    };
  }
}