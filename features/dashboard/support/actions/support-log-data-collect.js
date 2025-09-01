"use server";

import { options } from "@/lib/auth";
import prisma from "@/prisma/prisma";
import { BIZID } from "@/utils/data/constant";
import { getServerSession } from "next-auth";

export const supportLogDataCollect = async ({ xsl, xcomment }) => {
  const session = await getServerSession(options);
  if (!session?.user?.id) {
    return {
      success: false,
      message: "Unauthorized",
      status: 401,
    };
  }

  try {
    const isUserJoinLiveSupport = await prisma.support_live_join.findFirst({
      where: {
        xsl: Number(xsl),
        xstudent: Number(session?.user?.id),
      },
    });

    if (!isUserJoinLiveSupport) {
      return {
        success: false,
        message: "User not joined live support",
        status: 400,
      };
    }

    await prisma.support_live_join.update({
      where: {
        xsl: isUserJoinLiveSupport.xsl,
      },
      data: {
        xcomment: xcomment?.trim().slice(0, 500) || "",
      },
    });
    return {
      success: true,
      message: "Support log updated successfully",
      status: 200,
    };
  } catch (error) {
    console.error("Support log error:", error);
    return {
      success: false,
      message: "Failed to update support log",
      status: 500,
    };
  }
};
