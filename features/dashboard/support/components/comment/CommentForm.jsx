/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useQuill } from "react-quilljs";
import { useSession } from "next-auth/react";
import { createComment } from "../../actions/create-comment";
import { useToast } from "@/components/ui/Toast";

export const CommentForm = ({ post, setIsAction, isAction }) => {
  const router = useRouter();
  const { data: session } = useSession();
  const { toast } = useToast();
  const [isSubmit, setIsSubmit] = useState(false);
  const [contentUploading, setContentUploading] = useState(false);
  const { quill, quillRef } = useQuill({
    theme: "snow",
    modules: {
      toolbar: {
        container: [
          [{ header: [1, 2, 3, false] }],
          ["bold", "italic", "underline"],
          ["link", "image"],
        ],
        handlers: {
          image: function() {
            const input = document.createElement('input');
            input.setAttribute('type', 'file');
            input.setAttribute('accept', 'image/*');
            input.click();

            input.onchange = async () => {
              const file = input.files[0];
              if (file) {
                try {
                  const formData = new FormData();
                  formData.append("image", file);

                  const response = await fetch("/api/file/picture", {
                    method: "POST",
                    body: formData,
                  });

                  if (!response.ok) {
                    throw new Error("Server responded with an error");
                  }

                  const data = await response.json();
                  if (data && data.imageUrl) {
                    const range = this.quill.getSelection();
                    this.quill.insertEmbed(range ? range.index : 0, "image", data.imageUrl);
                  } else {
                    throw new Error("File upload response is missing imageUrl");
                  }
                } catch (error) {
                  console.error("Error uploading image:", error);
                  alert("Failed to upload image");
                }
              }
            };
          }
        }
      },
    },
  });

  // Helper function to convert base64 to blob
  const base64ToBlob = (base64, mimeType) => {
    const byteCharacters = atob(base64.split(",")[1]);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: mimeType });
  };

  // Custom image handler for base64 images
  const handleImageUpload = async (base64Data) => {
    try {
      const mimeType = base64Data.split(";")[0].split(":")[1];
      const blob = base64ToBlob(base64Data, mimeType);
      const file = new File([blob], `image.${mimeType.split("/")[1]}`, {
        type: mimeType,
      });

      const formData = new FormData();
      formData.append("image", file);

      const response = await fetch("/api/file/picture", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Server responded with an error");
      }

      const data = await response.json();
      if (data && data.imageUrl) {
        return data.imageUrl;
      } else {
        throw new Error("File upload response is missing imageUrl");
      }
    } catch (error) {
      console.error("Error uploading base64 image:", error);
      throw error;
    }
  };

  const formDataSubmit = async (_content) => {
    try {
      const res = await createComment({
        xcomment: _content,
        xpost_sl: post?.xsl,
        xreply_id: session?.user?.id,
        xreply_by: "Student",
        xreply_name: session?.user?.name,
        xreply_designation: "Student",
      });
      setIsAction(true);
      return res;
    } catch (error) {
      console.error("Error creating comment", error.message);
      return null;
    }
  };

  const resetForm = () => {
    setIsSubmit(true);
    router.refresh();
  };

  // Helper function
  const validateContent = (content) => {
    if (!content || content.trim() === "" || content === "<p><br></p>") {
      return false;
    }
    return true;
  };

  const handleSave = async () => {
    if (!validateContent(quill?.root.innerHTML)) {
      toast.error("Write something to submit");
      return;
    }
    setIsAction(false);
    setContentUploading(true);

    try {
      const htmlContent = quill?.root.innerHTML;
      const res = await formDataSubmit(htmlContent);

      if (res?.success) {
        toast.success("Comment Added successfully");
        resetForm();
      } else {
        toast.error("Failed to submit support");
      }
    } catch (error) {
      console.error("Error submitting comment:", error);
      toast.error("Failed to submit comment");
    } finally {
      setContentUploading(false);
    }
  };

  useEffect(() => {
    const handlePastedImages = async () => {
      if (quill) {
        try {
          // Handle paste events for base64 images
          quill.clipboard.addMatcher("IMG", async (node, delta) => {
            const src = node.getAttribute("src");
            if (src && src.startsWith("data:image/")) {
              // Convert base64 to uploaded image
              handleImageUpload(src)
                .then((imageUrl) => {
                  const range = quill.getSelection();
                  quill.insertEmbed(range ? range.index : 0, "image", imageUrl);
                  // Remove the base64 image
                  const images = quill.root.querySelectorAll(
                    'img[src^="data:image/"]'
                  );
                  images.forEach((img) => img.remove());
                })
                .catch((error) => {
                  console.error("Failed to upload pasted image:", error);
                  toast.error("Failed to upload pasted image");
                });
              // Return empty delta to prevent the base64 image from being inserted
              const { default: Delta } = await import("quill-delta");
              return new Delta();
            }
            return delta;
          });
        } catch (error) {
          console.error("Failed to setup paste handler:", error);
        }
      }
    };

    handlePastedImages();
  }, [quill]);

  useEffect(() => {
    if (isSubmit) {
      quill?.clipboard.dangerouslyPasteHTML("");
      setTimeout(() => {
        setIsSubmit(false);
      }, 400);
    }
  }, [isSubmit, quillRef]);

  return (
    <div className="my-6 mr-3">
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden relative">
        <div className="border-b border-gray-100 px-4 py-3 bg-gray-50">
          <h4 className="text-sm font-medium text-gray-700 flex items-center gap-2">
            <svg
              className="w-4 h-4 text-blue-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
            Add Your Comment
          </h4>
        </div>
        <div className="w-full min-h-[200px] max-h-[400px] overflow-auto">
          <div ref={quillRef} className="min-h-[200px]" />
        </div>
      </div>
      <div className="flex justify-between items-center mt-4">
        <div className="text-xs text-gray-500 flex items-center gap-1">
          <svg
            className="w-3 h-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          You can format text and add images to your comment
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-colors duration-200"
          >
            Cancel
          </button>
          <button
            disabled={contentUploading}
            type="button"
            onClick={handleSave}
            className="px-6 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-sm font-medium rounded-lg hover:from-blue-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-2 shadow-sm hover:shadow-md"
          >
            {contentUploading ? (
              <>
                <svg
                  className="animate-spin w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                <span>Submitting...</span>
              </>
            ) : (
              <>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
                <span>Submit</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

CommentForm.displayName = "CommentForm";
