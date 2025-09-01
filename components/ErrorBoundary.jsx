"use client";

import React from "react";
import { logComponentError } from "../lib/logger";

/**
 * Global Error Boundary Component with Database Logging
 * Catches JavaScript errors anywhere in the child component tree and logs them to the database
 */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      errorId: null,
    };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI
    return {
      hasError: true,
      error,
    };
  }

  async componentDidCatch(error, errorInfo) {
    // Log error to database
    try {
      const errorId = await logComponentError({
        xstudent: this.props.userId || 0, // Use provided userId or 0 for anonymous
        componentName: this.props.componentName || "Unknown Component",
        error,
        errorInfo,
      });

      this.setState({
        errorInfo,
        errorId: errorId?.id || null,
      });

      // Also log to console in development
      if (process.env.NODE_ENV === "development") {
        console.error("Error Boundary caught an error:", error);
        console.error("Error Info:", errorInfo);
      }
    } catch (loggingError) {
      console.error("Failed to log error to database:", loggingError);
    }

    // Call optional error callback
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }
  }

  handleRetry = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
      errorId: null,
    });
  };

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      // Custom fallback UI provided by parent
      if (this.props.fallback) {
        return this.props.fallback(this.state.error, this.handleRetry);
      }

      // Default fallback UI
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-md w-full space-y-8">
            <div className="text-center">
              <div className="mx-auto h-12 w-12 text-red-500">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                  />
                </svg>
              </div>
              <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
                Oops! Something went wrong
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                We&rsquo;re sorry, but something unexpected happened. The error
                has been logged and we&#39;ll look into it.
              </p>
              {this.state.errorId && (
                <p className="mt-1 text-xs text-gray-500">
                  Error ID: {this.state.errorId}
                </p>
              )}
            </div>

            <div className="mt-8 space-y-4">
              <button
                onClick={this.handleRetry}
                className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
              >
                Try Again
              </button>

              <button
                onClick={this.handleReload}
                className="group relative w-full flex justify-center py-2 px-4 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
              >
                Reload Page
              </button>

              <button
                onClick={() => window.history.back()}
                className="group relative w-full flex justify-center py-2 px-4 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
              >
                Go Back
              </button>
            </div>

            {process.env.NODE_ENV === "development" && this.state.error && (
              <details className="mt-6 p-4 bg-red-50 border border-red-200 rounded-md">
                <summary className="text-sm font-medium text-red-800 cursor-pointer">
                  Error Details (Development Only)
                </summary>
                <div className="mt-2 text-xs text-red-700">
                  <p className="font-semibold">Error:</p>
                  <pre className="whitespace-pre-wrap break-words">
                    {this.state.error.toString()}
                  </pre>
                  {this.state.error.stack && (
                    <>
                      <p className="font-semibold mt-2">Stack Trace:</p>
                      <pre className="whitespace-pre-wrap break-words text-xs">
                        {this.state.error.stack}
                      </pre>
                    </>
                  )}
                  {this.state.errorInfo?.componentStack && (
                    <>
                      <p className="font-semibold mt-2">Component Stack:</p>
                      <pre className="whitespace-pre-wrap break-words text-xs">
                        {this.state.errorInfo.componentStack}
                      </pre>
                    </>
                  )}
                </div>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

/**
 * Higher-order component to wrap components with error boundary
 * @param {React.Component} WrappedComponent - Component to wrap
 * @param {Object} options - Error boundary options
 * @param {string} options.componentName - Name for logging
 * @param {number} options.userId - User ID for logging
 * @param {Function} options.fallback - Custom fallback UI
 * @param {Function} options.onError - Error callback
 */
export function withErrorBoundary(WrappedComponent, options = {}) {
  const WithErrorBoundaryComponent = (props) => {
    return (
      <ErrorBoundary
        componentName={options.componentName || WrappedComponent.name}
        userId={options.userId || props.userId}
        fallback={options.fallback}
        onError={options.onError}
      >
        <WrappedComponent {...props} />
      </ErrorBoundary>
    );
  };

  WithErrorBoundaryComponent.displayName = `withErrorBoundary(${
    WrappedComponent.displayName || WrappedComponent.name
  })`;

  return WithErrorBoundaryComponent;
}

/**
 * Hook to manually report errors to the error boundary system
 */
export function useErrorHandler() {
  return React.useCallback((error, errorInfo = {}) => {
    // This will trigger the error boundary
    throw error;
  }, []);
}

/**
 * Async error handler for promises and async operations
 * @param {Function} asyncFn - Async function to wrap
 * @param {Object} options - Error handling options
 */
export function withAsyncErrorHandler(asyncFn, options = {}) {
  return async (...args) => {
    try {
      return await asyncFn(...args);
    } catch (error) {
      // Log async errors
      await logComponentError({
        xstudent: options.userId || 0,
        componentName: options.componentName || "Async Operation",
        error,
        errorInfo: { type: "async_error", args },
      });

      // Re-throw to let error boundaries handle it
      throw error;
    }
  };
}

export default ErrorBoundary;
