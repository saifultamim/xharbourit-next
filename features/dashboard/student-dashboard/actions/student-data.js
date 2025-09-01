"use server";

import { getServerSession } from "next-auth";
import { options } from "@/lib/auth";
import prisma from "@/prisma/prisma";
import { BIZID } from "@/utils/data/constant";

// Get student's enrolled courses
export async function getStudentCourses(studentId) {
  try {
    const courses = await prisma.salesdt.findMany({
      where: {
        xcus: +studentId,
      },
      select: {
        xsellsdtid: true,
        xitemcode: true,
        xitemdesc: true,
        xinvoicenum: true,
      },
      orderBy: {
        xtxntime: "desc",
      },
    });
    return courses;
  } catch (error) {
    console.error("Error fetching student courses:", error);
    return [];
  }
}

// Get student's assigned batches
export async function getStudentBatches(studentId) {
  try {
    const batches = await prisma.batch_assign.findMany({
      where: {
        xstudent: studentId,
        xstatus: "ACTIVE",
        bizid: BIZID,
      },
      include: {
        batch: {
          select: {
            xbatchname: true,
            xbatch: true,
          },
        },
        seitem: {
          select: {
            xdesc: true,
            xitemcode: true,
          },
        },
      },
      orderBy: {
        ztime: "desc",
      },
    });
    return batches;
  } catch (error) {
    console.error("Error fetching student batches:", error);
    return [];
  }
}

// Get notices for student's batches
export async function getStudentNotices(studentId) {
  try {
    // First get student's active batches
    const studentBatches = await prisma.batch_assign.findMany({
      where: {
        xstudent: studentId,
        xstatus: "ACTIVE",
      },
      select: {
        xbatch: true,
      },
    });

    const batchIds = studentBatches.map((b) => b.xbatch);

    if (batchIds.length === 0) {
      return [];
    }

    const notices = await prisma.notice.findMany({
      where: {
        xbatch: {
          in: batchIds,
        },
        zactive: 1,
      },
      include: {
        batch: {
          select: {
            xbatchname: true,
          },
        },
        seitem: {
          select: {
            xdesc: true,
          },
        },
      },
      orderBy: {
        ztime: "desc",
      },
      take: 5, // Limit to recent 5 notices
    });
    return notices;
  } catch (error) {
    console.error("Error fetching student notices:", error);
    return [];
  }
}

// Get upcoming classes for student's batches
export async function getStudentClasses(studentId) {
  try {
    // First get student's active batches
    const studentBatches = await prisma.batch_assign.findMany({
      where: {
        xstudent: studentId,
        xstatus: "ACTIVE",
      },
      select: {
        xbatch: true,
      },
    });

    const batchIds = studentBatches.map((b) => b.xbatch);

    if (batchIds.length === 0) {
      return [];
    }

    const classSchedules = await prisma.class_schedule.findMany({
      select: {
        xsl: true,
        xdate: true,
        xdescription: true,
        batch: {
          select: {
            xbatchname: true,
          },
        },
        seitem: {
          select: {
            xdesc: true,
          },
        },
      },
      where: {
        bizid: BIZID,
        xbatch: {
          in: batchIds,
        },
      },
      orderBy: {
        xdate: "asc",
      },
      take: 5, // Limit to next 5 classes
    });

    return classSchedules;
  } catch (error) {
    console.error("Error fetching student classes:", error);
    return [];
  }
}

// Get student information
export async function getStudentInfo(studentId) {
  try {
    const student = await prisma.edustudent.findUnique({
      where: {
        xstudent: studentId,
      },
      select: {
        xstudent: true,
        xstuname: true,
        xstuemail: true,
        xmobile: true,
        xrefno: true,
      },
    });
    return student;
  } catch (error) {
    console.error("Error fetching student info:", error);
    return null;
  }
}

// Get all student dashboard data
export async function getStudentDashboardData() {
  try {
    const session = await getServerSession(options);

    if (!session?.user?.id) {
      throw new Error("No authenticated user found");
    }

    const studentId = parseInt(session.user.id);

    const [student, courses, batches, notices, classes] = await Promise.all([
      getStudentInfo(studentId),
      getStudentCourses(studentId),
      getStudentBatches(studentId),
      getStudentNotices(studentId),
      getStudentClasses(studentId),
    ]);

    return {
      student,
      courses,
      batches,
      notices,
      classes,
    };
  } catch (error) {
    console.error("Error fetching student dashboard data:", error);
    return {
      student: null,
      courses: [],
      batches: [],
      notices: [],
      classes: [],
    };
  }
}
