"use server";

import prisma from "@/prisma/prisma";
import { BIZID } from "@/utils/data/constant";

export async function updateWatchTime(xsl, xitemcode, watchPercent, studentId, xserial) {
  try {
    if (!xsl || !xitemcode || !studentId || !xserial) {
      return {
        success: false,
        status: 400,
        error: "Requested data is missing",
      };
    }

    const watchTime = watchPercent ? parseFloat(watchPercent).toFixed(2) : "0";

    const [requestedVideo, nextLesson] = await prisma.$transaction([
      prisma.student_recorded_videos.findUnique({
        where: {
          bizid: BIZID,
          xsl,
        },
        select: {
          xwatch_time: true,
          xprev_watch_time: true,
          has_live_class: true,
          is_attend_class: true,
          prev_passed_quiz: true,
          has_passed_quiz: true,
        },
      }),
      prisma.student_recorded_videos.findFirst({
        where: {
          bizid: BIZID,
          xitemcode,
          xstudent: Number(studentId),
          xserial: { gt: xserial },
        },
        orderBy: {
          xserial: "asc",
        },
        select: {
          xsl: true,
        },
      }),
    ]);

    if (!requestedVideo) {
      return {
        success: false,
        status: 404,
        error: "Video not found",
      };
    }

    if (
      parseInt(requestedVideo.xwatch_time, 10) >= parseInt(watchPercent, 10)
    ) {
      return {
        success: true,
        status: 200,
        message: "Already watched",
        data: requestedVideo,
      };
    }

    const [updatedVideo] = await prisma.$transaction(
      [
        prisma.student_recorded_videos.update({
          data: {
            xwatch_time: parseInt(watchTime) > 0 ? watchTime.toString() : "0",
          },
          where: {
            xsl,
            xitemcode,
            bizid: BIZID,
          },
        }),
        nextLesson &&
          prisma.student_recorded_videos.update({
            data: {
              xprev_watch_time:
                parseInt(watchTime) > 0 ? watchTime.toString() : "0",
            },
            where: {
              xsl: nextLesson.xsl,
              xitemcode,
              bizid: BIZID,
            },
          }),
      ].filter(Boolean)
    );

    return {
      success: true,
      status: 200,
      message: "Update successfully",
      data: updatedVideo,
    };
  } catch (error) {
    console.error("Error updating watch time:", error.message);
    return {
      success: false,
      status: 500,
      error: "Error updating",
    };
  }
}