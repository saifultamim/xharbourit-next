"use server";
import prisma from "@/prisma/prisma";
import { BIZID } from "@/utils/data/constant";

export async function getExamInfo(courseId, batchId, lesson, studentId) {
  try {
    if (!courseId || !batchId || !lesson || !studentId) {
      return {
        success: false,
        message: "Missing required parameters",
        data: null,
      };
    }

    // Fetch regular exams
    const regularExams = await prisma.eduexammst.findMany({
      select: {
        xexammstsl: true,
        xdate: true,
        xenddate: true,
        xstarttime: true,
        xendtime: true,
        xset: true,
        xbatch: true,
        xlessonno: true,
        examtype: true,
        seitem: {
          select: {
            xdesc: true,
          },
        },
        batch: {
          select: {
            xbatchname: true,
          },
        },
        lesson: {
          select: {
            xdesc: true,
          },
        },
        exam_results: {
          select: {
            id: true,
            quescode: true,
            status: true,
            pass_status: true,
          },
          where: {
            bizid: BIZID,
            xitemcode: courseId,
            xbatch: +batchId,
            xlessonno: +lesson,
            xcus: +studentId,
            examtype: "Regular",
          },
        },
      },
      where: {
        bizid: BIZID,
        xitemcode: courseId.toString(),
        xbatch: +batchId,
        xlessonno: +lesson,
        examtype: "Regular",
        zactive: "ACTIVE",
      },
    });

    // Check if student has passed any exam for re-exam eligibility
    const hasResult = await prisma.exam_results.findFirst({
      where: {
        bizid: BIZID,
        xbatch: +batchId,
        xitemcode: courseId,
        xlessonno: +lesson,
        xcus: +studentId,
        pass_status: "Passed",
      },
      select: {
        exam_id: true,
      },
    });

    const condition = hasResult
      ? {
          lte: hasResult.exam_id,
        }
      : undefined;

    // Fetch re-exams
    const reExamLists = await prisma.eduexammst.findMany({
      select: {
        xexammstsl: true,
        xdate: true,
        xenddate: true,
        xstarttime: true,
        xendtime: true,
        xset: true,
        xbatch: true,
        xlessonno: true,
        exam_results: {
          select: {
            id: true,
            quescode: true,
            status: true,
            pass_status: true,
          },
          where: {
            bizid: BIZID,
            xitemcode: courseId,
            xbatch: +batchId,
            xlessonno: +lesson,
            xcus: +studentId,
            examtype: "Reexam",
          },
        },
        seitem: { select: { xdesc: true } },
        batch: { select: { xbatchname: true } },
        lesson: { select: { xdesc: true } },
      },
      where: {
        bizid: BIZID,
        xitemcode: courseId.toString(),
        xbatch: +batchId,
        xlessonno: +lesson,
        examtype: "Reexam",
        zactive: "ACTIVE",
        xexammstsl: condition,
      },
    });

    return {
      success: true,
      message: "Exam information retrieved successfully",
      data: {
        regularExams: regularExams || [],
        reexams: reExamLists || [],
      },
    };
  } catch (error) {
    console.error("Error fetching exam information:", error);
    return {
      success: false,
      message: "Failed to fetch exam information",
      data: null,
    };
  }
}
