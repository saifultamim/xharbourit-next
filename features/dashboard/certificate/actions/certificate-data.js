"use server";

import { getServerSession } from "next-auth";
import { options } from "@/lib/auth";
import prisma from "@/prisma/prisma";
import { BIZID } from "@/utils/data/constant";

// Get initial data for certificate page (courses + student ID)
export async function getCertificatePageData() {
  const session = await getServerSession(options);
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  try {
    const courses = await prisma.$queryRaw`
      SELECT DISTINCT
        course.xitemcode,
        course.xdesc
      FROM batch_assign
      JOIN seitem course ON batch_assign.xitemcode = course.xitemcode 
        AND batch_assign.bizid = course.bizid
      WHERE batch_assign.xstatus = '1' 
        AND batch_assign.xstudent = ${parseInt(session.user.id)} 
        AND batch_assign.bizid = ${BIZID}
      ORDER BY course.xdesc
    `;
    return {
      courses,
      studentId: session.user.id,
    };
  } catch (error) {
    console.error("Error fetching certificate page data:", error);
    throw error;
  }
}

// Get detailed certificate data including student, course, batch, and lesson information
export async function getCertificateData(courseCode, batchId, lessonId) {
  const session = await getServerSession(options);
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  try {
    const studentId = parseInt(session.user.id);

    // Get student information
    const student = await prisma.student.findFirst({
      where: {
        xstudent: studentId,
        bizid: BIZID,
      },
      select: {
        xstudent: true,
        xname: true,
        xemail: true,
        xmobile: true,
      },
    });

    if (!student) {
      throw new Error("Student not found");
    }

    // Get course information
    const course = await prisma.seitem.findFirst({
      where: {
        xitemcode: courseCode,
        bizid: BIZID,
      },
      select: {
        xitemcode: true,
        xdesc: true,
      },
    });

    // Get batch information
    const batch = await prisma.batch.findFirst({
      where: {
        xbatch: parseInt(batchId),
        xitemcode: courseCode,
        bizid: BIZID,
      },
      select: {
        xbatch: true,
        xbatchname: true,
        xitemcode: true,
      },
    });

    // Get lesson information
    const lesson = await prisma.lesson.findFirst({
      where: {
        xlesson: parseInt(lessonId),
        xitemcode: courseCode,
        bizid: BIZID,
      },
      select: {
        xlesson: true,
        xdesc: true,
        xitemcode: true,
      },
    });

    // Check if student is enrolled in this course/batch
    const enrollment = await prisma.batch_assign.findFirst({
      where: {
        xstudent: studentId,
        xitemcode: courseCode,
        xbatch: parseInt(batchId),
        xstatus: "1",
        bizid: BIZID,
      },
    });

    const pass_status = enrollment ? "Enrolled" : "Not Enrolled";

    return {
      student,
      seitem: course,
      batch,
      lesson,
      pass_status,
      enrollment_status: !!enrollment,
    };
  } catch (error) {
    console.error("Error fetching certificate data:", error);
    throw error;
  }
}
