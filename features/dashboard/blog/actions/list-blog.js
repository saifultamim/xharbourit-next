"use server";

import { options } from "@/lib/auth";
import prisma from "@/prisma/prisma";
import { getServerSession } from "next-auth";
import { BIZID } from "@/utils/data/constant";

export const listBlogs = async (category) => {
  const session = await getServerSession(options);

  if (!session?.user?.id) {
    return {
      success: false,
      message: "Unauthorized",
      status: 401,
      data: [],
    };
  }

  if (!category) {
    return {
      success: false,
      message: "Category is required",
      status: 400,
      data: [],
    };
  }

  try {
    const blogs = await prisma.blogmaster.findMany({
      where: {
        bizid: BIZID,
        xcategory: category,
      },
      select: {
        xsl: true,
        xtitle: true,
        xcategory: true,
        xblog: true,
        xname: true,
        zemail: true,
        xstatus: true,
        ztime: true,
        ximage: true,
        xreadnum: true,
        xreview: true,
        xtype: true,
      },
      orderBy: {
        ztime: 'desc',
      },
    });

    return {
      success: true,
      message: "Blogs fetched successfully",
      status: 200,
      data: blogs,
    };
  } catch (error) {
    console.error("List blogs error:", error);
    return {
      success: false,
      message: "Failed to fetch blogs",
      status: 500,
      data: [],
    };
  }
};

export const getAllBlogs = async () => {
  const session = await getServerSession(options);

  if (!session?.user?.id) {
    return {
      success: false,
      message: "Unauthorized",
      status: 401,
      data: [],
    };
  }

  try {
    const blogs = await prisma.blogmaster.findMany({
      where: {
        bizid: BIZID,
      },
      select: {
        xsl: true,
        xtitle: true,
        xcategory: true,
        xblog: true,
        xname: true,
        zemail: true,
        xstatus: true,
        ztime: true,
        ximage: true,
        xreadnum: true,
        xreview: true,
        xtype: true,
      },
      orderBy: {
        ztime: 'desc',
      },
    });

    return {
      success: true,
      message: "All blogs fetched successfully",
      status: 200,
      data: blogs,
    };
  } catch (error) {
    console.error("Get all blogs error:", error);
    return {
      success: false,
      message: "Failed to fetch blogs",
      status: 500,
      data: [],
    };
  }
};