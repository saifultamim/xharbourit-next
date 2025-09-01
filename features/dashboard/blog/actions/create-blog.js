"use server";

import { options } from "@/lib/auth";
import prisma from "@/prisma/prisma";
import { getServerSession } from "next-auth";
import { BIZID } from "@/utils/data/constant";

export const createBlog = async (blogData) => {
  const session = await getServerSession(options);

  if (!session?.user?.id) {
    return {
      success: false,
      message: "Unauthorized",
      status: 401,
    };
  }

  const { category, title, blog, xreadnum = 0, xreview = 0, xtype = "Student", image = "" } = blogData;

  if (!category || !title || !blog) {
    return {
      success: false,
      message: "Category, title, and description are required",
      status: 400,
    };
  }

  try {
    const newBlog = await prisma.blogmaster.create({
      data: {
        bizid: BIZID,
        zemail: session?.user?.email || "",
        xname: session?.user?.name || "Anonymous",
        xcategory: category,
        xtitle: title,
        xblog: blog,
        xreadnum: parseInt(xreadnum) || 0,
        xreview: parseInt(xreview) || 0,
        xtype: xtype,
        ximage: image,
        xstatus: "Published",
      },
    });

    return {
      success: true,
      message: "Blog created successfully",
      status: 200,
      data: newBlog,
    };
  } catch (error) {
    console.error("create blog error:", error);
    return {
      success: false,
      message: "Failed to create blog",
      status: 500,
    };
  }
};
