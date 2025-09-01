"use server";

import { options } from "@/lib/auth";
import prisma from "@/prisma/prisma";
import { BIZID } from "@/utils/data/constant";
import { getServerSession } from "next-auth";

export const getNoticeInformation = async (courseCode, batchId) => {
  const session = await getServerSession(options);

  if (!session?.user?.id) {
    return {
      success: false,
      message: "Unauthorized",
      status: 401,
    };
  }

  if (!courseCode) {
    return {
      success: false,
      message: "Course not found",
      status: 404,
    };
  }

  if (!batchId) {
    return {
      success: false,
      message: "Batch not found",
      status: 404,
    };
  }

  const batch = parseInt(batchId);

  try {
    const noticeInfo = await prisma.$queryRaw`
    SELECT
    notice.xtitle,
    notice.xdate,
    notice.xdescription,
    course.xdesc AS course_description,
    batch.xbatchname AS course_batch
    FROM
      notice
    JOIN
    seitem AS course ON notice.xitemcode = course.xitemcode AND notice.bizid = course.bizid
    JOIN
      batch ON notice.xbatch = batch.xbatch AND notice.bizid = batch.bizid
    WHERE
      notice.bizid = ${BIZID} AND notice.xitemcode = ${courseCode} AND notice.xbatch = ${batch} AND notice.zactive=1;`;

    return {
      success: true,
      message: "Notice information fetched successfully",
      status: 200,
      data: noticeInfo,
    };
  } catch (error) {
    console.error("notice information error:", error);
    return {
      success: false,
      message: "Failed to fetch notice information",
      status: 500,
    };
  }
};
