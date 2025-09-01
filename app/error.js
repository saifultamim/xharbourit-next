"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ErrorAlert } from "@/components/ui/ErrorAlert";
import { Icons } from "@/components/Icon";
import { FiAlertTriangle } from "react-icons/fi";

export default function Error({ error, reset }) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Application Error:", error);
  }, [error]);

  return (
    <Container>
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-lg w-full text-center">
          {/* Error Alert Component */}
          <div className="mb-8">
            <ErrorAlert
              icon={FiAlertTriangle}
              title="Something went wrong!"
              description={
                error?.message ||
                "An unexpected error occurred. Please try again or contact support if the problem persists."
              }
              className="border-red-200 bg-red-50"
            />
          </div>

          {/* Error Details (Development Only) */}
          {process.env.NODE_ENV === "development" && error?.stack && (
            <div className="mb-8 p-4 bg-gray-100 rounded-lg text-left">
              <h3 className="text-sm font-semibold text-gray-700 mb-2">
                Error Details (Development):
              </h3>
              <pre className="text-xs text-gray-600 overflow-auto max-h-32">
                {error.stack}
              </pre>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-4">
            <button
              onClick={reset}
              className="inline-flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
            >
              <Icons.refresh className="h-5 w-5" />
              Try Again
            </button>

            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
            >
              <Icons.home className="h-5 w-5" />
              Go to Homepage
            </Link>
          </div>

          {/* Additional Help */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-500 mb-4">
              If this error persists, please contact our support team:
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <Link
                href="/contact"
                className="text-blue-600 hover:text-blue-800 hover:underline"
              >
                Contact Support
              </Link>
              <Link
                href="/dashboard/support"
                className="text-blue-600 hover:text-blue-800 hover:underline"
              >
                Help Center
              </Link>
            </div>
          </div>

          {/* Error ID for Support */}
          <div className="mt-6">
            <p className="text-xs text-gray-400">
              Error ID: {Date.now().toString(36)}
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
}
