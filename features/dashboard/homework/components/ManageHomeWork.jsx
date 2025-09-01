"use client";

import React, { useState } from "react";
import HomeworkFilter from "./HomeWorkFilter";
import { EmptyList } from "@/components/ui/EmptyList";
import HomeworkTable from "./HomeWorkTable";
import HomeworkModal from "./HomeWorkModal";
import {
  getHomeworkInformation,
  submitHomework,
} from "../actions/homework-info";
import { useToast } from "@/components/ui/Toast";

const ManageHomeWork = ({ studentEnrollCourses, studentId }) => {
  const { toast } = useToast();
  const [homeworkState, setHomeworkState] = useState({
    items: [],
    isLoading: false,
    hasSearched: false,
    error: null,
  });

  const [modalState, setModalState] = useState({
    isOpen: false,
    selectedHomework: null,
    errors: null,
    isNewFile: false,
  });

  const [expandedRow, setExpandedRow] = useState(null);

  const toggleExpand = (index) =>
    setExpandedRow(expandedRow === index ? null : index);

  const handleSearch = async (filters) => {
    if (!filters || !filters.courseId || !filters.batchId) {
      return;
    }

    try {
      setHomeworkState((prev) => ({
        ...prev,
        isLoading: true,
        error: null,
      }));

      const result = await getHomeworkInformation(
        filters.courseId,
        filters.batchId,
        filters.studentId
      );

      if (result.success) {
        setHomeworkState((prev) => ({
          ...prev,
          items: result.data || [],
          isLoading: false,
          hasSearched: true,
          error: null,
        }));
      } else {
        setHomeworkState((prev) => ({
          ...prev,
          items: [],
          isLoading: false,
          hasSearched: true,
          error: new Error(result.message || "Failed to fetch homework data"),
        }));
      }

      setExpandedRow(null);
    } catch (error) {
      setHomeworkState((prev) => ({
        ...prev,
        items: [],
        error:
          error instanceof Error
            ? error
            : new Error("An error occurred while searching"),
        isLoading: false,
        hasSearched: true,
      }));
    }
  };

  const openModal = (homework) => {
    setModalState({
      isOpen: true,
      selectedHomework: homework,
      errors: null,
      isNewFile: false,
    });
  };

  const closeModal = () => {
    setModalState({
      isOpen: false,
      selectedHomework: null,
      errors: null,
      isNewFile: false,
    });
  };

  const handleSubmit = async (formData) => {
    try {
      const { selectedHomework, isNewFile } = modalState;

      formData.set("xstudent", studentId);
      formData.set("xitemcode", selectedHomework?.xitemcode || "");
      formData.set("xbatch", selectedHomework?.xbatch || "");
      formData.set("xduedate", selectedHomework?.xduedate || "");

      const result = await submitHomework(formData);
      if (result.success) {
        const updatedHomeworkItems = homeworkState.items.map((item) =>
          item.xquesid === selectedHomework?.xquesid
            ? { ...item, homework_submit: [result?.data] }
            : item
        );

        setHomeworkState((prev) => ({
          ...prev,
          items: updatedHomeworkItems,
        }));

        toast.success("Homework submitted successfully");
        closeModal();
      } else {
        toast.error(result.message || "Failed to submit homework");
        setModalState((prev) => ({
          ...prev,
          errors: result.errors || null,
        }));
      }
    } catch (error) {
      setModalState((prev) => ({
        ...prev,
        errors: {
          general: ["Failed to submit homework. Please try again."],
        },
      }));
    }
  };

  return (
    <div>
      <div className="max-w-4xl mx-auto mb-10">
        <HomeworkFilter
          studentEnrollCourses={studentEnrollCourses}
          studentId={studentId}
          onSearch={handleSearch}
        />
      </div>

      {homeworkState.hasSearched && homeworkState.items.length === 0 ? (
        <EmptyList description="No homeworks found according to recent filter" />
      ) : homeworkState.items.length > 0 ? (
        <div className="border rounded-lg">
          <HomeworkTable
            homeworkItems={homeworkState.items}
            expandedRow={expandedRow}
            toggleExpand={toggleExpand}
            openModal={openModal}
          />
        </div>
      ) : null}

      {modalState.selectedHomework && (
        <HomeworkModal
          isModalOpen={modalState.isOpen}
          closeModal={closeModal}
          selectedHomework={modalState.selectedHomework}
          errors={modalState.errors}
          handleSubmit={handleSubmit}
        />
      )}
    </div>
  );
};

export default ManageHomeWork;
