/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { createPortal } from "react-dom";

// Toast Context
const ToastContext = createContext();

// Toast types
export const TOAST_TYPES = {
  SUCCESS: "success",
  ERROR: "error",
  WARNING: "warning",
  INFO: "info",
};

// Toast positions
export const TOAST_POSITIONS = {
  TOP_RIGHT: "top-right",
  TOP_LEFT: "top-left",
  TOP_CENTER: "top-center",
  BOTTOM_RIGHT: "bottom-right",
  BOTTOM_LEFT: "bottom-left",
  BOTTOM_CENTER: "bottom-center",
};

// Individual Toast Component
function ToastItem({ toast, onRemove }) {
  const [isVisible, setIsVisible] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);

  useEffect(() => {
    // Trigger entrance animation
    const timer = setTimeout(() => setIsVisible(true), 10);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (toast.duration && toast.duration > 0) {
      const timer = setTimeout(() => {
        handleRemove();
      }, toast.duration);
      return () => clearTimeout(timer);
    }
  }, [toast.duration]);

  const handleRemove = () => {
    setIsRemoving(true);
    setTimeout(() => {
      onRemove(toast.id);
    }, 300); // Animation duration
  };

  const getToastStyles = () => {
    const baseStyles =
      "flex items-start p-4 mb-3 rounded-lg shadow-lg border transition-all duration-300 transform max-w-sm bg-white";

    const typeStyles = {
      [TOAST_TYPES.SUCCESS]: "border-l-4 border-green-500 text-green-800",
      [TOAST_TYPES.ERROR]: "border-l-4 border-red-500 text-red-800",
      [TOAST_TYPES.WARNING]: "border-l-4 border-yellow-500 text-yellow-800",
      [TOAST_TYPES.INFO]: "border-l-4 border-blue-500 text-blue-800",
    };

    const animationStyles = isRemoving
      ? "opacity-0 scale-95 translate-x-full"
      : isVisible
      ? "opacity-100 scale-100 translate-x-0"
      : "opacity-0 scale-95 translate-x-full";

    return `${baseStyles} ${typeStyles[toast.type]} ${animationStyles}`;
  };

  const getIcon = () => {
    const iconStyles = "w-5 h-5 mr-3 mt-0.5 flex-shrink-0";

    switch (toast.type) {
      case TOAST_TYPES.SUCCESS:
        return (
          <svg
            className={`${iconStyles} text-green-500`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
        );
      case TOAST_TYPES.ERROR:
        return (
          <svg
            className={`${iconStyles} text-red-500`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clipRule="evenodd"
            />
          </svg>
        );
      case TOAST_TYPES.WARNING:
        return (
          <svg
            className={`${iconStyles} text-yellow-500`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
        );
      case TOAST_TYPES.INFO:
        return (
          <svg
            className={`${iconStyles} text-blue-500`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              clipRule="evenodd"
            />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className={getToastStyles()}>
      {getIcon()}
      <div className="flex-1">
        {toast.title && (
          <div className="font-semibold text-sm mb-1 leading-tight">{toast.title}</div>
        )}
        <div className="text-sm leading-relaxed">{toast.message}</div>
      </div>
      {toast.closable !== false && (
        <button
          onClick={handleRemove}
          className="ml-3 text-gray-400 hover:text-gray-600 transition-all duration-200 hover:bg-gray-100 rounded-full p-1 flex-shrink-0"
          aria-label="Close notification"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      )}
    </div>
  );
}

// Toast Container Component
function ToastContainer({ toasts, position, onRemove }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || toasts.length === 0) return null;

  const getPositionStyles = () => {
    const baseStyles = "fixed z-[9999] pointer-events-none";

    switch (position) {
      case TOAST_POSITIONS.TOP_RIGHT:
        return `${baseStyles} top-20 right-4`;
      case TOAST_POSITIONS.TOP_LEFT:
        return `${baseStyles} top-20 left-4`;
      case TOAST_POSITIONS.TOP_CENTER:
        return `${baseStyles} top-20 left-1/2 transform -translate-x-1/2`;
      case TOAST_POSITIONS.BOTTOM_RIGHT:
        return `${baseStyles} bottom-4 right-4`;
      case TOAST_POSITIONS.BOTTOM_LEFT:
        return `${baseStyles} bottom-4 left-4`;
      case TOAST_POSITIONS.BOTTOM_CENTER:
        return `${baseStyles} bottom-4 left-1/2 transform -translate-x-1/2`;
      default:
        return `${baseStyles} top-20 right-4`;
    }
  };

  return createPortal(
    <div className={getPositionStyles()}>
      <div className="pointer-events-auto">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
        ))}
      </div>
    </div>,
    document.body
  );
}

// Toast Provider Component
export function ToastProvider({
  children,
  position = TOAST_POSITIONS.TOP_RIGHT,
  maxToasts = 5,
}) {
  const [toasts, setToasts] = useState([]);

  const addToast = (toast) => {
    const id = Date.now() + Math.random();
    const newToast = {
      id,
      type: TOAST_TYPES.INFO,
      duration: 5000,
      closable: true,
      ...toast,
    };

    setToasts((prev) => {
      const updated = [newToast, ...prev];
      return updated.slice(0, maxToasts);
    });

    return id;
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  const removeAllToasts = () => {
    setToasts([]);
  };

  const updateToast = (id, updates) => {
    setToasts((prev) =>
      prev.map((toast) => (toast.id === id ? { ...toast, ...updates } : toast))
    );
  };

  // Convenience methods
  const toast = {
    success: (message, options = {}) =>
      addToast({ ...options, message, type: TOAST_TYPES.SUCCESS }),
    error: (message, options = {}) =>
      addToast({ ...options, message, type: TOAST_TYPES.ERROR }),
    warning: (message, options = {}) =>
      addToast({ ...options, message, type: TOAST_TYPES.WARNING }),
    info: (message, options = {}) =>
      addToast({ ...options, message, type: TOAST_TYPES.INFO }),
    custom: (options) => addToast(options),
  };

  const contextValue = {
    toasts,
    addToast,
    removeToast,
    removeAllToasts,
    updateToast,
    toast,
  };

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      <ToastContainer
        toasts={toasts}
        position={position}
        onRemove={removeToast}
      />
    </ToastContext.Provider>
  );
}

// Hook to use toast
export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}

// Export default toast component
export default ToastProvider;
