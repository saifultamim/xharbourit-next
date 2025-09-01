"use server";

import { options } from "@/lib/auth";
import prisma from "@/prisma/prisma";
import { BIZID } from "@/utils/data/constant";
import { getServerSession } from "next-auth";

export const createSupportPost = async (
  xitemcode,
  xmessage,
  xfile,
  xsubject
) => {
  const session = await getServerSession(options);
  if (!session?.user?.id) {
    return {
      success: false,
      message: "Unauthorized",
      status: 401,
    };
  }

  if (!xitemcode || !xmessage || !xsubject) {
    return {
      success: false,
      message: "Please fill all the fields",
      status: 400,
    };
  }

  try {
    await prisma.support_post.create({
      data: {
        xitemcode,
        xmessage,
        bizid: BIZID,
        xstudent: +session.user.id,
        xfile,
        xsubject: xsubject?.trim(),
      },
    });
    return {
      success: true,
      message: "Support post created successfully",
      status: 200,
    };
  } catch (error) {
    console.error("Support post create error:", error);
    return {
      success: false,
      message: "Failed to create support post",
      status: 500,
    };
  }
};
