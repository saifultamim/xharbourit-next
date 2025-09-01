"use server";

import { options } from "@/lib/auth";
import prisma from "@/prisma/prisma";
import { BIZID } from "@/utils/data/constant";
import { getServerSession } from "next-auth";

export const getCourseInformation = async () => {
  const session = await getServerSession(options);
  if (!session?.user?.id) {
    return {
      success: false,
      message: "Unauthorized",
      status: 401,
    };
  }

  try {
    const courseInformation = await prisma.$queryRaw`
      SELECT DISTINCT
        srv.xitemcode, 
        si.xtype, 
        si.xitemid, 
        si.xdesc, 
        si.xlongdesc, 
        si.xstdprice, 
        si.ximage 
      FROM student_recorded_videos AS srv
      INNER JOIN seitem si ON srv.xitemcode = si.xitemcode
      WHERE srv.bizid = ${BIZID}
        AND srv.xstudent = ${parseInt(session.user.id)}
    `;

    return {
      success: true,
      message: "Course information fetched successfully",
      status: 200,
      data: courseInformation,
    };
  } catch (error) {
    console.error("course information error:", error);
    return {
      success: false,
      message: "Failed to fetch course information",
      status: 500,
    };
  }
};
