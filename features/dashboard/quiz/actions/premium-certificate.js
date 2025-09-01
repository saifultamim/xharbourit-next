"use server";

import { BIZID, QUIZ_TYPE } from "@/utils/data/constant";
import prisma from "@/prisma/prisma";
import { getServerSession } from "next-auth";
import { options } from "@/lib/auth";

export async function getPremiumCertificate(courseId) {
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

    const [quizTopics, quizResults] = await Promise.all([
      prisma.quizzes.findMany({
        where: {
          bizid: BIZID,
          xitemcode: courseId,
          xquiz_type: QUIZ_TYPE.FINAL,
        },
        select: {
          xsl: true,
          xtopics: true,
        },
      }),
      prisma.quiz_results.findMany({
        where: {
          bizid: BIZID,
          xitemcode: courseId,
          xstudent: parseInt(studentId),
          xquiz_type: QUIZ_TYPE.FINAL,
        },
        select: {
          xquizsl: true,
          xquiz_type: true,
          xstatus: true,
          xstudent: true,
          ztime: true,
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
      }),
    ]);

    if (quizResults?.length === 0) {
      return {
        success: false,
        status: 404,
        error: "No quiz results found for the given student and course",
      };
    }

    const studentName = quizResults[0].edustudent.xstuname;
    const course = quizResults[0].seitem.xdesc;
    const latestZtime = quizResults.reduce((latest, result) => {
      const resultTime = new Date(result.ztime).getTime();
      return resultTime > latest ? resultTime : latest;
    }, 0);

    const completionDate = new Date(latestZtime).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

    const topicsArray = quizTopics.map((topic) => {
      const result = quizResults.find((r) => r.xquizsl === topic.xsl);
      return {
        xquizsl: topic.xsl,
        xtopics: topic.xtopics,
        xstatus: result ? result.xstatus : null,
      };
    });

    return {
      success: true,
      status: 200,
      message: "Success",
      data: {
        xstudent: quizResults[0].xstudent,
        studentName,
        course,
        completionDate,
        passingYear: new Date(latestZtime).getFullYear(),
        topics: topicsArray,
      },
    };
  } catch (error) {
    console.error("Error fetching premium certificate:", error.message);
    return {
      success: false,
      status: 500,
      error: "Something went wrong",
    };
  }
}