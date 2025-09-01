import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * Log levels for categorizing different types of logs
 */
export const LOG_LEVELS = {
  ERROR: "error",
  WARN: "warn",
  INFO: "info",
  DEBUG: "debug",
};

/**
 * Entity types for categorizing what the log is related to
 */
export const ENTITY_TYPES = {
  USER: "user",
  AUTH: "auth",
  API: "api",
  COMPONENT: "component",
  DATABASE: "database",
  SYSTEM: "system",
};

/**
 * Database logging service that integrates with Prisma Log model
 */
class DatabaseLogger {
  /**
   * Log an entry to the database
   * @param {Object} logData - The log data
   * @param {number} logData.xstudent - Student ID (required)
   * @param {string} logData.action - Action being performed (required)
   * @param {string} logData.entity - Entity type (optional)
   * @param {string} logData.entityId - Entity ID (optional)
   * @param {string} logData.message - Log message (optional)
   * @param {string} logData.level - Log level (defaults to 'info')
   */
  async log(logData) {
    try {
      const {
        xstudent,
        action,
        entity = null,
        entityId = null,
        message = null,
        level = LOG_LEVELS.INFO,
      } = logData;

      // Validate required fields
      if (!xstudent || !action) {
        console.error("Logger: xstudent and action are required fields");
        return null;
      }

      // Create log entry in database
      const logEntry = await prisma.log.create({
        data: {
          xstudent: parseInt(xstudent),
          action,
          entity,
          entityId: entityId ? String(entityId) : null,
          message,
          level,
        },
      });

      // Also log to console in development
      if (process.env.NODE_ENV === "development") {
        console.log(
          `[${level.toUpperCase()}] ${action}: ${message || "No message"}`
        );
      }

      return logEntry;
    } catch (error) {
      // Fallback to console logging if database logging fails
      console.error("Failed to log to database:", error);
      console.log(
        `[FALLBACK] ${logData.level || "INFO"}: ${logData.action} - ${
          logData.message || "No message"
        }`
      );
      return null;
    }
  }

  /**
   * Log an error with stack trace
   * @param {Object} errorData - Error data
   * @param {number} errorData.xstudent - Student ID
   * @param {string} errorData.action - Action that caused the error
   * @param {Error} errorData.error - The error object
   * @param {string} errorData.entity - Entity type
   * @param {string} errorData.entityId - Entity ID
   */
  async logError(errorData) {
    const { xstudent, action, error, entity, entityId } = errorData;

    const errorMessage =
      error instanceof Error
        ? `${error.message}\n${error.stack}`
        : String(error);

    return this.log({
      xstudent,
      action,
      entity: entity || ENTITY_TYPES.SYSTEM,
      entityId,
      message: errorMessage,
      level: LOG_LEVELS.ERROR,
    });
  }

  /**
   * Log authentication events
   * @param {Object} authData - Authentication data
   * @param {number} authData.xstudent - Student ID
   * @param {string} authData.action - Auth action (login, logout, etc.)
   * @param {boolean} authData.success - Whether the action was successful
   * @param {string} authData.message - Additional message
   */
  async logAuth(authData) {
    const { xstudent, action, success, message } = authData;

    return this.log({
      xstudent,
      action: `auth_${action}`,
      entity: ENTITY_TYPES.AUTH,
      entityId: String(xstudent),
      message: message || (success ? "Success" : "Failed"),
      level: success ? LOG_LEVELS.INFO : LOG_LEVELS.WARN,
    });
  }

  /**
   * Log component errors (for error boundaries)
   * @param {Object} componentData - Component error data
   * @param {number} componentData.xstudent - Student ID (use 0 for anonymous)
   * @param {string} componentData.componentName - Name of the component
   * @param {Error} componentData.error - The error object
   * @param {Object} componentData.errorInfo - React error info
   */
  async logComponentError(componentData) {
    const { xstudent = 0, componentName, error, errorInfo } = componentData;

    const errorMessage = `Component: ${componentName}\nError: ${
      error.message
    }\nStack: ${error.stack}\nComponent Stack: ${
      errorInfo?.componentStack || "N/A"
    }`;

    return this.log({
      xstudent,
      action: "component_error",
      entity: ENTITY_TYPES.COMPONENT,
      entityId: componentName,
      message: errorMessage,
      level: LOG_LEVELS.ERROR,
    });
  }

  /**
   * Get recent logs for a student
   * @param {number} xstudent - Student ID
   * @param {number} limit - Number of logs to retrieve (default: 50)
   * @param {string} level - Filter by log level (optional)
   */
  async getStudentLogs(xstudent, limit = 50, level = null) {
    try {
      const where = { xstudent: parseInt(xstudent) };
      if (level) {
        where.level = level;
      }

      return await prisma.log.findMany({
        where,
        orderBy: { createdAt: "desc" },
        take: limit,
      });
    } catch (error) {
      console.error("Failed to retrieve student logs:", error);
      return [];
    }
  }

  /**
   * Get system-wide error logs
   * @param {number} limit - Number of logs to retrieve (default: 100)
   * @param {Date} since - Get logs since this date (optional)
   */
  async getErrorLogs(limit = 100, since = null) {
    try {
      const where = { level: LOG_LEVELS.ERROR };
      if (since) {
        where.createdAt = { gte: since };
      }

      return await prisma.log.findMany({
        where,
        orderBy: { createdAt: "desc" },
        take: limit,
      });
    } catch (error) {
      console.error("Failed to retrieve error logs:", error);
      return [];
    }
  }

  /**
   * Clean up old logs (for maintenance)
   * @param {number} daysToKeep - Number of days to keep logs (default: 30)
   */
  async cleanupOldLogs(daysToKeep = 30) {
    try {
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);

      const result = await prisma.log.deleteMany({
        where: {
          createdAt: { lt: cutoffDate },
        },
      });

      console.log(`Cleaned up ${result.count} old log entries`);
      return result.count;
    } catch (error) {
      console.error("Failed to cleanup old logs:", error);
      return 0;
    }
  }
}

// Create singleton instance
const logger = new DatabaseLogger();

export default logger;

// Export convenience functions
export const logError = (errorData) => logger.logError(errorData);
export const logAuth = (authData) => logger.logAuth(authData);
export const logComponentError = (componentData) =>
  logger.logComponentError(componentData);
export const log = (logData) => logger.log(logData);
