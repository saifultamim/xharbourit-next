"use server";

import prisma from "@/prisma/prisma";
import { BIZID } from "@/utils/data/constant";

export async function getRecordedVideos(itemcode, studentId) {
  try {
    if (!itemcode || !studentId) {
      return {
        success: false,
        status: 400,
        error: "Missing required parameters: itemcode and studentId",
      };
    }

    // Find max free video serial
    const maxSerialForFreeVideo =
      await prisma.student_recorded_videos.findFirst({
        where: {
          xitemcode: itemcode,
          bizid: BIZID,
          xstatus: 1,
          is_free: 1,
        },
        orderBy: {
          xserial: "desc",
        },
        select: {
          xserial: true,
        },
      });

    const maxSerial = maxSerialForFreeVideo?.xserial || 0;

    // Fetch student video content
    const data = await prisma.student_recorded_videos.findMany({
      orderBy: {
        xserial: "asc",
      },
      where: {
        xitemcode: itemcode,
        bizid: BIZID,
        xstatus: 1,
        xstudent: Number(studentId),
      },
      select: {
        xsl: true,
        xitemcode: true,
        xserial: true,
        xlesson: true,
        xbatch: true,
        xprev_watch_time: true,
        xwatch_time: true,
        is_free: true,
        is_lock: true,
        has_live_class: true,
        is_attend_class: true,
        prev_passed_quiz: true,
        has_passed_quiz: true,
        seitem: {
          select: {
            xitemcode: true,
            xdesc: true,
          },
        },
        lesson: {
          select: {
            xlesson: true,
            xdesc: true,
            xvideolink: true,
            resources: {
              select: {
                xsl: true,
                xtitle: true,
                xfile: true,
              },
              where: {
                xstatus: 1,
              },
            },
            quizzes: {
              select: {
                xsl: true,
                xitemcode: true,
                xlesson: true,
                xset: true,
                xquiz_type: true,
                xtopics: true,
                quiz_results: {
                  select: {
                    xsl: true,
                  },
                },
              },
              where: {
                xitemcode: itemcode,
                bizid: BIZID,
                xstatus: 1,
              },
            },
          },
        },
      },
    });

    return {
      success: true,
      data: {
        maxSerial,
        videos: data,
      },
    };
  } catch (error) {
    console.error("Error fetching recorded videos:", error.message);
    return {
      success: false,
      status: 500,
      error: "Something went wrong",
    };
  }
}

export async function updateAttendClass(selectedVideoId, value) {
  try {
    const updatedData = await prisma.student_recorded_videos.update({
      data: {
        is_attend_class: value,
      },
      where: {
        xsl: selectedVideoId,
        bizid: BIZID,
      },
    });

    return {
      success: true,
      message: "Update successfully",
      data: updatedData,
    };
  } catch (error) {
    console.error("Error updating attend class:", error.message);
    return {
      success: false,
      status: 500,
      error: "Error updating",
    };
  }
}
