import { BIZID } from "@/lib/constant";
import prisma from "@/lib/db";

const NOTICE_FETCH_LIMIT = 10;

export const getDashboardData = async (studentId) => {
  if (!studentId) {
    throw new Error("Student ID is required");
  }

  try {
    const purchasedCourses = await prisma.salesdt.findMany({
      select: {
        xsellsdtid: true,
        xitemcode: true,
        xitemdesc: true,
      },
      where: {
        bizid: BIZID,
        xcus: studentId.toString(),
      },
    });

    const batches = await prisma.batch_assign.findMany({
      where: {
        xstudent: parseInt(studentId),
        bizid: BIZID,
        xstatus: "ACTIVE",
      },
      select: {
        xsl: true,
        xbatch: true,
        batch: { select: { xbatchname: true } },
        seitem: { select: { xdesc: true } },
      },
    });

    if (!batches.length) {
      return {
        purchasedCourses,
        batches: [],
      };
    }

    const batch = batches.map((batch) => parseInt(batch.xbatch));

    const batchNotices = await prisma.notice.findMany({
      where: {
        bizid: BIZID,
        xbatch: {
          in: batch,
        },
      },
      select: {
        xsl: true,
        xbatch: true,
        xtitle: true,
        xdescription: true,
        xdate: true,
        batch: { select: { xbatchname: true } },
        seitem: { select: { xdesc: true } },
      },
      orderBy: {
        xsl: "desc",
      },
      take: NOTICE_FETCH_LIMIT,
    });

    return {
      purchasedCourses,
      batches,
      batchNotices,
    };
  } catch (error) {
    console.error("Error fetching dashboard data:", error);
    throw error;
  }
};
