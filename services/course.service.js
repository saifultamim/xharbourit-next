import prisma from "@/prisma/prisma";
import { BIZID } from "@/utils/data/constant";

const DEFAULT_SELECT = {
  xitemid: true,
  xitemcode: true,
  xdesc: true,
  xlongdesc: true,
  xcat: true,
  ximage: true,
};

const DEFAULT_ORDER_BY = {
  field: "ztime",
  direction: "desc",
};

export class CourseService {
  /**
   * Build query options for Prisma
   */
  static buildQueryOptions(options) {
    const queryOptions = {
      where: {
        bizid: BIZID,
        zactive: 1,
      },
      select: { ...DEFAULT_SELECT, xmrp: true },
      orderBy: {
        [options.orderBy?.field || DEFAULT_ORDER_BY.field]:
          options.orderBy?.direction || DEFAULT_ORDER_BY.direction,
      },
    };

    if (options.limit && options.limit > 0) {
      return {
        ...queryOptions,
        take: options.limit,
      };
    }

    return queryOptions;
  }

  /**
   * Get courses with optional pagination and sorting
   */
  static async getCourses(options) {
    try {
      const queryOptions = this.buildQueryOptions(options);
      let result = await prisma.seitem.findMany(queryOptions);

      result = result.map((course) => ({
        ...course,
        xmrp: Number(course?.xmrp)?.toFixed(2),
      }));
      return result;
      // return COURSES;
    } catch (error) {
      console.error("Error fetching courses:", error);
      throw new Error("Failed to fetch courses");
    }
  }

  /**
   * Get a single course by ID
   */
  static async getCourseById(id) {
    try {
      const course = await prisma.seitem.findUnique({
        where: {
          bizid_xitemcode: {
            xitemcode: id.toString(),
            bizid: BIZID,
          },
        },
        select: DEFAULT_SELECT,
      });

      if (!course) {
        throw new Error(`Course with ID ${id} not found`);
      }

      return course;
    } catch (error) {
      console.error(`Error fetching course with ID ${id}:`, error);
      throw error;
    }
  }

  /**
   * Get limited number of courses with optional sorting
   */
  static async getLimitedCourses(limit, orderBy) {
    return this.getCourses({ limit, orderBy });
  }

  /**
   * Get all courses with optional sorting
   */
  static async getAllCourses(orderBy) {
    return this.getCourses({ orderBy });
  }

  /**
   * Search courses by keyword in title or description
   */
  static async searchCourses(keyword, options) {
    try {
      const queryOptions = this.buildQueryOptions(options);
      return await prisma.seitem.findMany({
        ...queryOptions,
        where: {
          bizid: BIZID,
          OR: [
            { xdesc: { contains: keyword, mode: "insensitive" } },
            { xlongdesc: { contains: keyword, mode: "insensitive" } },
            { xitemcode: { contains: keyword, mode: "insensitive" } },
          ],
        },
      });
    } catch (error) {
      console.error("Error searching courses:", error);
      throw new Error("Failed to search courses");
    }
  }

  static async getCourseContents(id) {
    const courseContent = await prisma.course_contents.findUnique({
      where: {
        bizid_xitemcode: {
          xitemcode: id.toString(),
          bizid: BIZID,
        },
      },
      select: {
        xsl: true,
        course_content: true,
        course_curriculum: true,
        course_project: true,
        course_faq: true,
        class_details: true,
        course_video: true,
        course_trainer: true,
      },
    });

    return courseContent || null;
  }

  static async getCourseSkipCurrentId(id) {
    return await prisma.seitem.findMany({
      where: {
        NOT: { xitemcode: id.toString() },
        bizid: BIZID,
        zactive: 1,
      },
      select: DEFAULT_SELECT,
    });
  }

  async enrolledCourseBatches(id, studentId) {
    const batches = await prisma.$queryRaw`SELECT 
      batch.xbatch as id,
      batch.xbatchname
      FROM batch_assign 
      JOIN batch ON batch_assign.xitemcode = batch.xitemcode AND batch_assign.xbatch = batch.xbatch
      WHERE batch_assign.xstatus = '1' AND batch_assign.xitemcode = ${id} AND batch_assign.xstudent = ${studentId}`;

    return batches;
  }

  async enrolledCourseLessons(id) {
    const lessons = await prisma.lesson.findMany({
      select: {
        xlesson: true,
        xdesc: true,
      },
      where: {
        bizid: BIZID,
        xitemcode: id,
      },
    });

    return lessons;
  }
}

export const courseService = new CourseService();
