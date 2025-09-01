"use server";

import { options } from "@/lib/auth";
import prisma from "@/prisma/prisma";
import { BIZID } from "@/utils/data/constant";
import { getServerSession } from "next-auth";

export const getSupportPostList = async (filter = "All", page = 1, limit = 10) => {
  const session = await getServerSession(options);
  if (!session?.user?.id) {
    return {
      success: false,
      message: "Unauthorized",
      status: 401,
    };
  }

  try {
    // Step 1: Fetch batch assignment for the student
    const findUserByBatch = await prisma.batch_assign.findMany({
      where: {
        xstudent: +session?.user?.id,
        bizid: BIZID,
      },
      select: { xitemcode: true },
    });

    const sanitizedStudentItem = findUserByBatch?.map((std) => std.xitemcode);

    if (!sanitizedStudentItem.length) {
      return {
        success: true,
        message: "No enrolled courses found",
        status: 200,
        data: { supportPosts: [], counts: { all: 0, pending: 0, myPost: 0, solved: 0 } }
      };
    }

    // Step 2: Fetch category based on the student's item codes
    const findCategory = await prisma.seitem.findMany({
      where: {
        bizid: BIZID,
        xitemcode: { in: sanitizedStudentItem },
      },

      select: { xtype: true },
    });

    const sanitizedCategory = findCategory?.map((std) => std.xtype);

    if (!sanitizedCategory.length) {
      return {
        success: true,
        message: "No categories found",
        status: 200,
        data: { supportPosts: [], counts: { all: 0, pending: 0, myPost: 0, solved: 0 } }
      };
    }
    // Step 3: Fetch courses based on categories
    const findCourse = await prisma.seitem.findMany({
      where: {
        bizid: BIZID,
        xtype: { in: sanitizedCategory },
      },
      select: {
        xdesc: true,
        xitemcode: true,
      },
    });

    const _sanitizedStudentItem = findCourse?.map((std) => std.xitemcode);

    if (!_sanitizedStudentItem.length) {
      return {
        success: true,
        message: "No courses found",
        status: 200,
        data: { supportPosts: [], counts: { all: 0, pending: 0, myPost: 0, solved: 0 } }
      };
    }

    // Step 4: Build filter conditions based on filter type
    let filterConditions = {
      bizid: BIZID,
      xitemcode: {
        in: _sanitizedStudentItem,
      },
    };

    // Apply filter-specific conditions
    switch (filter) {
      case "Pending":
        filterConditions.xstatus = "Pending";
        filterConditions.xstudent = +session?.user?.id;
        break;
      case "Solved":
        filterConditions.xstatus = "Solved";
        break;
      case "My Post":
        filterConditions.xstudent = +session?.user?.id;
        break;
      case "All":
      default:
        filterConditions.OR = [
          { xstatus: { in: ["Solved", "Approved"] } },
          { AND: [{ xstudent: +session?.user?.id }, { xstatus: "Pending" }] },
        ];
        break;
    }

    // Fetch support posts with pagination
    const supportPosts = await prisma.support_post.findMany({
      where: filterConditions,
      include: {
        support_post_comment: true,
        edustudent: {
          select: {
            xstudent: true,
            xstuname: true,
          },
        },
        seitem: {
          select: {
            xcat: true,
            xtype: true,
          },
        },
      },
      orderBy: {
        xsl: "desc",
      },
      skip: (page - 1) * limit,
      take: limit,
    });

    // Get total counts for all filters (for the counts object)
    const allPosts = await prisma.support_post.findMany({
      where: {
        bizid: BIZID,
        xitemcode: {
          in: _sanitizedStudentItem,
        },
        OR: [
          { xstatus: { in: ["Solved", "Approved"] } },
          { AND: [{ xstudent: +session?.user?.id }, { xstatus: "Pending" }] },
        ],
      },
      select: {
        xstatus: true,
        xstudent: true,
      },
    });

    // Count the statuses using allPosts
    const counts = {
      all: allPosts.length,
      pending: allPosts.filter((post) => post.xstatus === "Pending").length,
      myPost: allPosts.filter(
        (post) => post.xstudent === +session?.user?.id
      ).length,
      solved: allPosts.filter((post) => post.xstatus === "Solved").length,
    };
    
    return {
      success: true,
      message: "Support post list fetched successfully",
      status: 200,
      data: {
        supportPosts,
        counts,
        hasMore: supportPosts.length === limit,
        currentPage: page,
        totalPages: Math.ceil(allPosts.length / limit),
      },
    };
  } catch (error) {
    console.error("Support post list error:", error);
    return {
      success: false,
      message: "Failed to fetch support post list",
      status: 500,
    };
  }
};
