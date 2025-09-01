import prisma from "@/lib/db";
import { BIZID } from "@/lib/constant";



const DEFAULT_SELECT = {
    xteacher: true,
    xteachername: true,
    xexpartarea: true,
    xsortindex: true,
    ximage: true,
} ;

const DEFAULT_ORDER_BY = {
    field: "xsortindex",
    direction: "asc" ,
};

export class MentorService {
    /**
     * Build query options for Prisma
     */
    static buildQueryOptions(options) {
        const queryOptions = {
            where: {
                bizid: BIZID,
                zactive: 1,
            },
            select: DEFAULT_SELECT,
            orderBy: {
                [options.orderBy?.field || DEFAULT_ORDER_BY.field]: options.orderBy?.direction || DEFAULT_ORDER_BY.direction,
            },
        };

        return queryOptions;
    }

    /**
     * Get mentors with optional pagination and sorting
     */
    static async getMentors(options = {}) {
        try {
            const queryOptions = this.buildQueryOptions(options);
            const result = await prisma.eduteacher.findMany(queryOptions);
            return result;
        } catch (error) {
            console.error("Error fetching mentors:", error);
            throw new Error("Failed to fetch mentors");
        }
    }

    /**
     * Get a single course by ID
     */
    static async getMentorById(id) {
        try {
            const mentor = await prisma.eduteacher.findUnique({
                where: {
                    xteacher: id,
                    bizid: BIZID,
                },
                select: { 
                    ...DEFAULT_SELECT, 
                    xowndesc: true, 
                    xeducation: true 
                },
            });

            if (!mentor) {
                throw new Error(`Mentor with ID ${id} not found`);
            }

            return mentor;
        } catch (error) {
            console.error(`Error fetching mentor with ID ${id}:`, error);
            throw error;
        }
    }

    /**
     * Get all mentors with optional sorting
     */
    static async getAllmentors(orderBy) {
        return this.getMentors({ orderBy });
    }
}
