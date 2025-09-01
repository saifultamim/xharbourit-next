"use server";

import { options } from "@/lib/auth";
import prisma from "@/prisma/prisma";
import { getServerSession } from "next-auth";
import { BIZID } from "@/utils/data/constant";

export const getStudyMaterialInfo = async (courseId, batchId) => {
  const session = await getServerSession(options);

  if (!session?.user?.id) {
    return {
      success: false,
      message: "Unauthorized",
      status: 401,
    };
  }

  if (!courseId) {
    return {
      success: false,
      message: "Course ID not found",
      status: 400,
    };
  }

  if (!batchId) {
    return {
      success: false,
      message: "Batch ID not found",
      status: 400,
    };
  }

  try {
    const studyMaterial = await prisma.studymaterial.findMany({
      where: {
        bizid: BIZID,
        xitemcode: courseId,
        xbatch: +batchId,
      },
      select: {
        xsl: true,
        xlessonname: true,
        xdate: true,
        xemburl: true,
      },
    });

    return {
      success: true,
      message: "Study material fetched successfully",
      status: 200,
      data: studyMaterial,
    };
  } catch (error) {
    console.error("get study material error:", error);
    return {
      success: false,
      message: "Failed to get study material",
      status: 500,
    };
  }
};
