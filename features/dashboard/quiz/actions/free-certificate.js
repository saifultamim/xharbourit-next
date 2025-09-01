"use server";

import { BIZID } from "@/utils/data/constant";
import { getServerSession } from "next-auth";
import prisma from "@/prisma/prisma";
import { options } from "@/lib/auth";

export async function getFreeCertificate(courseId) {
  try {
    const session = await getServerSession(options);
    const { id: studentId } = session?.user || {};

    if (!studentId || !courseId) {
      return {
        success: false,
        status: 400,
        error: "Required parameters not found",
      };
    }

    const freeContent = await prisma.student_recorded_videos.findMany({
      orderBy: {
        xlesson: "desc",
      },
      where: {
        bizid: BIZID,
        xstudent: parseInt(studentId),
        xitemcode: courseId,
        is_free: 1,
      },
      select: {
        xserial: true,
        xlesson: true,
        has_passed_quiz: true,
      },
    });

    if (freeContent.length === 0) {
      return {
        success: true,
        status: 404,
        message: "No free lessons available.",
        data: { allFreeQuizPassed: false },
      };
    }

    const allFreeQuizPassed = freeContent.every(
      (result) => result.has_passed_quiz === 1
    );

    if (!allFreeQuizPassed) {
      return {
        success: true,
        status: 200,
        message: "Success",
        data: { allFreeQuizPassed },
      };
    }

    const result = await prisma.quiz_results.findFirst({
      where: {
        bizid: BIZID,
        xstudent: parseInt(studentId),
        xitemcode: courseId,
        xlesson: freeContent[0].xlesson,
      },
      select: {
        ztime: true,
        xstudent: true,
        edustudent: {
          select: {
            xstuname: true,
          },
        },
        seitem: {
          select: {
            xdesc: true,
          },
        },
      },
    });

    const studentName = result?.edustudent?.xstuname;
    const course = result?.seitem?.xdesc;

    const dateOfCompletion = new Date(result.ztime).toLocaleDateString(
      "en-GB",
      {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }
    );

    return {
      success: true,
      status: 200,
      message: "Success",
      data: {
        xstudent: result.xstudent,
        allFreeQuizPassed,
        studentName,
        course,
        dateOfCompletion,
        passingYear: new Date(result.ztime).getFullYear(),
      },
    };
  } catch (error) {
    console.error("Error fetching free certificate:", error.message);
    return {
      success: false,
      status: 500,
      error: "Something went wrong",
    };
  }
}