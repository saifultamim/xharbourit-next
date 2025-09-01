"use server";

import { options } from "@/lib/auth";
import prisma from "@/prisma/prisma";
import { BIZID } from "@/utils/data/constant";
import { getServerSession } from "next-auth";

export const sessionDataCollect = async (xlive_sl, xcomment = '', xtopic = '') => {
  const session = await getServerSession(options);
  if (!session?.user?.id) {
    return {
      success: false,
      message: "Unauthorized",
      status: 401,
    };
  }

  try {
    const isSessionExist = await prisma.support_live_join.findFirst({
      where: {
        xlive_sl: Number(xlive_sl),
        xstudent: Number(session?.user?.id),
      },
    });

    if (isSessionExist) {
      return {
        success: false,
        message: "Student already joined this session",
        status: 400,
        data: isSessionExist
      };
    }

    const collectStudentData = await prisma.support_live_join.create({
      data: {
        bizid: BIZID,
        xlive_sl: Number(xlive_sl),
        xstudent: Number(session?.user?.id),
        xcomment: xcomment || '',
        xtopic: xtopic || '',
      },
    });
    return {
      success: true,
      message: "Student data collected successfully",
      status: 200,
      data: collectStudentData,
    };
  } catch (error) {
    console.error("Student data collect error:", error);
    return {
      success: false,
      message: "Failed to collect student data",
      status: 500,
    };
  }
};
