"use server";

import { options } from "@/lib/auth";
import prisma from "@/prisma/prisma";
import { BIZID } from "@/utils/data/constant";
import { getServerSession } from "next-auth";

export const getSupportLogs = async () => {
  const session = await getServerSession(options);
  if (!session?.user?.id) {
    return {
      success: false,
      message: "Unauthorized",
      status: 401,
    };
  }

  try {
    const supportLogs = await prisma.support_live_join.findMany({
      where: {
        bizid: BIZID,
        xstudent: Number(session?.user?.id),
      },
      orderBy: {
        xsl: "desc",
      },
    });
    return {
      success: true,
      message: "Support logs fetched successfully",
      status: 200,
      data: supportLogs,
    };
  } catch (error) {
    console.error("Support logs error:", error);
    return {
      success: false,
      message: "Failed to fetch support logs",
      status: 500,
    };
  }
};
