import prisma from "@/prisma/prisma";
import { BIZID } from "@/utils/data/constant";

export async function getRecordedVideoContent(itemcode, studentId) {
  try {
    const maxSerialForFreeVideo = await findMaxFreeVideoSerial(itemcode);
    const maxSerial = maxSerialForFreeVideo?.xserial || 0;

    const data = await fetchStudentVideoContent(itemcode, studentId);

    return data.map((video) => ({
      ...video,
      isLastFreeVideo: video.xserial === maxSerial ? 1 : 0,
    }));
  } catch (error) {
    console.error("Error getting recorded video content:", error);
    throw error;
  }
}

async function findMaxFreeVideoSerial(itemcode) {
  return prisma.student_recorded_videos.findFirst({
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
}

async function fetchStudentVideoContent(itemcode, studentId) {
  return prisma.student_recorded_videos.findMany({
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
}
