import prisma from "@/prisma/prisma";
import { BIZID } from "@/utils/data/constant";
import CredentialsProvider from "next-auth/providers/credentials";
const bcrypt = require("bcrypt");

// Helper function for consistent error logging with enhanced reporting
function logAuthError(error, context, userId = null) {
  console.error(`[AUTH ERROR] ${context}:`, {
    message: error.message,
    timestamp: new Date().toISOString(),
    ...(error.stack && { stack: error.stack }),
  });
}

export const options = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      async authorize(credentials) {
        try {
          // Input validation
          if (!credentials?.xmobile || !credentials?.xpassword) {
            const error = new Error("Missing credentials");
            logAuthError(error, "MISSING_CREDENTIALS");
            throw error;
          }

          const mobile = credentials.xmobile.trim();
          const password = credentials.xpassword;

          // Validate mobile format (basic validation)
          if (!/^[0-9+\-\s()]+$/.test(mobile)) {
            const error = new Error("Invalid mobile format");
            logAuthError(error, "INVALID_MOBILE_FORMAT");
            throw error;
          }

          // Find user in database
          const user = await prisma.edustudent.findFirst({
            where: {
              bizid: BIZID,
              xmobile: mobile,
            },
            select: {
              xstudent: true,
              xstuname: true,
              xstuemail: true,
              xmobile: true,
              xpassword: true,
            },
          });

          if (!user) {
            const error = new Error("User not found");
            logAuthError(error, "USER_NOT_FOUND");

            throw error;
          }

          // Verify password
          const isPasswordMatched = await bcrypt.compare(
            password,
            user.xpassword
          );

          if (!isPasswordMatched) {
            const error = new Error("Invalid password");
            logAuthError(error, "INVALID_PASSWORD", user.xstudent);
            throw error;
          }

          // Return sanitized user data
          const userdata = {
            id: user.xstudent,
            name: user.xstuname,
            email: user.xstuemail,
            mobile: user.xmobile,
          };

          return userdata;
        } catch (error) {
          // Log the error for debugging
          logAuthError(error, "AUTHORIZATION_FAILED");

          // Always throw the error to maintain consistent error handling
          throw error;
        }
      },
    }),
  ],
  pages: {
    signIn: "/",
  },
  callbacks: {
    session: async ({ session, token }) => {
      if (token) {
        session.user = {
          id: token.sub,
          name: token.name,
          email: token.email,
          mobile: token.mobile,
        };
      }
      return session;
    },
    jwt: async ({ user, token }) => {
      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;
        token.mobile = user.mobile;
      }
      return token;
    },
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
};
