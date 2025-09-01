"use client";
import Link from "next/link";
import { Icons } from "@/components/Icon";
import { Container } from "@/components/ui/Container";

export const metadata = {
  title: "Page Not Found - harbour IT",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <Container>
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          {/* Error Icon */}
          <div className="mb-8">
            <Icons.alert className="mx-auto h-24 w-24 text-red-500" />
          </div>

          {/* Error Code */}
          <div className="mb-6">
            <h1 className="text-6xl font-bold text-gray-900 mb-2">404</h1>
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">
              Page Not Found
            </h2>
            <p className="text-gray-600 mb-8">
              Sorry, the page you are looking for could not be found. It might
              have been moved, deleted, or you entered the wrong URL.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 w-full bg-primary hover:bg-secondary text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
            >
              <Icons.home className="h-5 w-5" />
              Go to Homepage
            </Link>

            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center justify-center gap-2 w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
            >
              <Icons.arrowLeft className="h-5 w-5" />
              Go Back
            </button>
          </div>

          {/* Additional Help */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-500 mb-4">
              Need help? Try these popular pages:
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <Link
                href="/about"
                className="text-blue-600 hover:text-blue-800 hover:underline"
              >
                About Us
              </Link>
              <Link
                href="/contact"
                className="text-blue-600 hover:text-blue-800 hover:underline"
              >
                Contact
              </Link>
              <Link
                href="/course"
                className="text-blue-600 hover:text-blue-800 hover:underline"
              >
                Courses
              </Link>
              <Link
                href="/login"
                className="text-blue-600 hover:text-blue-800 hover:underline"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
