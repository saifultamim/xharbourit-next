"use server";

import { cache } from "react";
import { studentService } from "@/services/student.service";
import { courseService } from "@/services/course.service";
import { ensureAuthenticated } from "@/utils/authUtils";

export const getStudentData = cache(async (userId, mobile) => {
  try {
    const [student, enrolledCourses] = await Promise.all([
      studentService.getStudentByPhone(mobile),
      studentService.getStudentEnrollCourses(parseInt(userId)),
    ]);

    return {
      student,
      enrolledCourses,
    };
  } catch (error) {
    throw new Error("Failed to fetch student data");
  }
});

export async function fetchBatches(courseId) {
  await new Promise((resolve) => setTimeout(resolve, 500));

  try {
    const { studentId } = await ensureAuthenticated();

    if (!courseId) {
      throw new Error("Invalid courseId or studentId");
    }

    const batches = await courseService.enrolledCourseBatches(
      courseId,
      studentId
    );

    return { success: true, batches };
  } catch (error) {
    console.error("Error fetching batches:", error);
    throw error;
  }
}

export async function fetchLessons(courseId) {
  await new Promise((resolve) => setTimeout(resolve, 500));

  await ensureAuthenticated();

  if (!courseId) {
    throw new Error("Invalid courseId");
  }

  try {
    const lessons = await courseService.enrolledCourseLessons(courseId);

    return { success: true, lessons };
  } catch (error) {
    console.error("Error fetching lessons:", error);
    throw error;
  }
}
