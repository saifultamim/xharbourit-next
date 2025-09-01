"use client";

import { Suspense } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/Table";
import { EmptyList } from "@/components/ui/EmptyList";

// Helper function to format date
const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

// Helper function to format time
const formatTime = (timeString) => {
  if (!timeString) return "N/A";
  const time = new Date(timeString);
  return time.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

// Join Button Component
const JoinButton = ({ classItem }) => {
  const handleJoin = () => {
    if (classItem?.xjoinlink) {
      const cleanLink = classItem.xjoinlink.trim().replace(/`/g, "");
      window.open(cleanLink, "_blank");
    }
  };

  return (
    <button
      onClick={handleJoin}
      className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
      disabled={!classItem?.xjoinlink}
    >
      Join Class
    </button>
  );
};
const ClassLists = ({ classes }) => {
  if (!Array.isArray(classes)) {
    console.error("Expected 'classes' to be an array, but received:", classes);
    return (
      <div>
        <Suspense
          fallback={<div className="text-red-200">Loading Classes...</div>}
        >
          <EmptyList description="Invalid data format for classes." />
        </Suspense>
      </div>
    );
  }

  if (classes.length === 0) {
    return (
      <div>
        <Suspense
          fallback={<div className="text-red-200">Loading Classes...</div>}
        >
          <EmptyList description="No classes found according to recent filter" />
        </Suspense>
      </div>
    );
  }

  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-50 border-b">
            <TableHead className="font-semibold uppercase">#</TableHead>
            <TableHead className="font-semibold uppercase">Detail</TableHead>
            <TableHead className="font-semibold uppercase">Passcode</TableHead>
            <TableHead className="font-semibold uppercase">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {classes.map((classItem, index) => {
            return (
              <TableRow key={classItem.xclass}>
                <TableCell className="font-medium">
                  <span>{index + 1}</span>
                </TableCell>
                <TableCell>
                  <p className="flex flex-col gap-1 text-base font-semibold text-red-500">
                    <span
                      dangerouslySetInnerHTML={{
                        __html:
                          classItem?.lesson?.xdesc ||
                          "No description available",
                      }}
                    ></span>
                    <span className="text-gray-500 text-sm">
                      From: {formatDate(classItem?.xstartdate)} at{" "}
                      {formatTime(classItem?.xstarttime)} -{" "}
                      {formatTime(classItem?.xendtime)}
                    </span>
                    <span className="text-blue-600 text-sm">
                      Duration: {classItem?.xduration || "N/A"} minutes
                    </span>
                  </p>
                </TableCell>
                <TableCell className="font-mono text-lg">
                  {classItem?.xmeetingpass || "N/A"}
                </TableCell>
                <TableCell>
                  <JoinButton classItem={classItem} />
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};
export default ClassLists;
