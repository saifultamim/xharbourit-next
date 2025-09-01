"use server";

import { options } from "@/lib/auth";
import prisma from "@/prisma/prisma";
import { BIZID } from "@/utils/data/constant";
import { getServerSession } from "next-auth";

export const createComment = async ({
  xreply_by,
  xcomment,
  xreply_name,
  xreply_designation,
  xpost_sl,
  xreply_id,
}) => {
  const session = await getServerSession(options);
  if (!session?.user?.id) {
    return {
      success: false,
      message: "Unauthorized",
      status: 401,
    };
  }



  if (
    !xreply_by ||
    !xcomment ||
    !xreply_name ||
    !xreply_designation ||
    !xpost_sl ||
    !xreply_id
  ) {
    return {
      success: false,
      message: "Please fill all the required fields",
      status: 400,
    };
  }

  try {
    await prisma.support_post_comment.create({
      data: {
        bizid: BIZID,
        xcomment: xcomment,
        xpost_sl: xpost_sl,
        xreply_id: xreply_id,
        xreply_by: xreply_by,
        xreply_name: xreply_name,
        xreply_designation: xreply_designation,
      },
    });

    return {
      success: true,
      message: "Comment created successfully",
      status: 200,
    };
  } catch (error) {
    console.error("Comment create error:", error);
    return {
      success: false,
      message: "Failed to create comment",
      status: 500,
    };
  }
};
