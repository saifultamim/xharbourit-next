"use server";

import { options } from "@/lib/auth";
import prisma from "@/prisma/prisma";
import { BIZID } from "@/utils/data/constant";
import { getServerSession } from "next-auth";

export const getJoinClassInformation = async () => {
  const session = await getServerSession(options);
  if (!session?.user?.id) {
    return {
      success: false,
      message: "Unauthorized",
      status: 401,
    };
  }

  try {
    const isStudentAssignToBatch = await prisma.batch_assign.findMany({
      where: {
        xstudent: parseInt(session.user.id),

        xstatus: "ACTIVE",
      },
      select: {
        xbatch: true,
      },
    });

    if (isStudentAssignToBatch.length === 0) {
      return {
        success: false,
        message: "Student is not assigned to any batch",
        status: 404,
      };
    }

    const joinClassInformation = await prisma.classdet.findMany({
      orderBy: [
        {
          xclass: "desc",
        },
        {
          xstartdate: "desc",
        },
      ],
      select: {
        xclass: true,
        xstartdate: true,
        xenddate: true,
        xstarttime: true,
        xendtime: true,
        xduration: true,
        xmeetingpass: true,
        xjoinlink: true,
        xlesson: true,
        xbatch: true,
        xitemcode: true,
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
        attendance: {
          select: {
            xclass: true,
            xstudent: true,
          },
        },
      },
      where: {
        bizid: BIZID,
        xbatch: {
          in: isStudentAssignToBatch.map((data) => data.xbatch),
        },
      },
    });

    return {
      success: true,
      message: "Join class information fetched successfully",
      status: 200,
      data: joinClassInformation,
    };
  } catch (error) {
    console.error("join class information error:", error);
    return {
      success: false,
      message: "Failed to fetch join class information",
      status: 500,
    };
  }
};
