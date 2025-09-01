"use server";

import { options } from "@/lib/auth";
import prisma from "@/prisma/prisma";
import { BIZID } from "@/utils/data/constant";
import { getServerSession } from "next-auth";

export const getSessionLink = async () => {
  const session = await getServerSession(options);
  if (!session?.user?.id) {
    return {
      success: false,
      message: "Unauthorized",
      status: 401,
    };
  }

  try {
    const sessionLink = await prisma.support_live.findMany({
      where: {
        bizid: BIZID,
        xstatus: "Live",
      },
      include: {
        eduteacher: {
          select: {
            xteachername: true,
          },
        },
      },
    });
    return {
      success: true,
      message: "Live session link fetched successfully",
      status: 200,
      data: sessionLink,
    };
  } catch (error) {
    console.error("Live session link error:", error);
    return {
      success: false,
      message: "Failed to fetch live session link",
      status: 500,
    };
  }
};
