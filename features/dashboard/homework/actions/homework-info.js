"use server";

import { options } from "@/lib/auth";
import prisma from "@/prisma/prisma";
import { BIZID } from "@/utils/data/constant";
import { getServerSession } from "next-auth";

export const getHomeworkInformation = async (
  courseCode,
  batchId,
  studentId
) => {
  const session = await getServerSession(options);

  if (!session?.user?.id) {
    return {
      success: false,
      message: "Unauthorized",
      status: 401,
    };
  }

  if (!courseCode) {
    return {
      success: false,
      message: "Course not found",
      status: 404,
    };
  }

  if (!batchId) {
    return {
      success: false,
      message: "Batch not found",
      status: 404,
    };
  }

  const batch = parseInt(batchId);

  try {
    const homeWorks = await prisma.homework_questions.findMany({
      select: {
        xquesid: true,
        xitemcode: true,
        xdate: true,
        xduedate: true,
        xmarks: true,
        xbatch: true,
        xtitle: true,
        xdescription: true,
        xfile_name: true,
        batch: {
          select: {
            xbatchname: true,
          },
        },
        seitem: {
          select: {
            xdesc: true,
          },
        },
        homework_submit: {
          select: {
            xsl: true,
            xmarks: true,
            xdescription: true,
            xfile_name: true,
          },
          where: {
            xstudent: +studentId,
            bizid: BIZID,
            xitemcode: courseCode.toString(),
            xbatch: batch,
          },
        },
      },
      where: {
        bizid: BIZID,
        xitemcode: courseCode.toString(),
        xbatch: batch,
      },
      orderBy: { xquesid: "desc" },
    });

    return {
      success: true,
      message: "Homework information fetched successfully",
      status: 200,
      data: homeWorks,
    };
  } catch (error) {
    console.error("homework information error:", error);
    return {
      success: false,
      message: "Failed to fetch homework information",
      status: 500,
    };
  }
};

export const submitHomework = async (formData) => {
  const session = await getServerSession(options);

  if (!session?.user?.id) {
    return {
      success: false,
      message: "Unauthorized",
      status: 401,
    };
  }

  const xquesid = formData.get("xquesid");
  const xdescription = formData.get("xdescription");
  const xfile_name = formData.get("xfile_name");
  const xstudent = formData.get("xstudent");
  const xitemcode = formData.get("xitemcode");
  const xbatch = formData.get("xbatch");
  const xduedate = formData.get("xduedate");
  const submissionId = formData.get("submissionId");

  // Validation
  const errors = {};
  if (!xdescription || xdescription.trim() === "") {
    errors.description = ["Description is required"];
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      errors,
    };
  }

  try {
    let result;

    if (submissionId) {
      // Update existing submission
      result = await prisma.homework_submit.update({
        where: {
          xsl: parseInt(submissionId),
        },
        data: {
          xdescription,
          xfile_name: xfile_name || null,
        },
      });
    } else {
      // Create new submission
      result = await prisma.homework_submit.create({
        data: {
          xquesid: parseInt(xquesid),
          xstudent: parseInt(xstudent),
          xitemcode,
          xbatch: parseInt(xbatch),
          xdescription,
          xfile_name: xfile_name || null,
          xdate: new Date(),
          bizid: BIZID,
          zemail: session?.user?.email,
        },
      });
    }

    return {
      success: true,
      message: submissionId
        ? "Homework updated successfully"
        : "Homework submitted successfully",
      data: result,
    };
  } catch (error) {
    console.error("Homework submission error:", error);
    return {
      success: false,
      message: "Failed to submit homework",
      status: 500,
    };
  }
};
