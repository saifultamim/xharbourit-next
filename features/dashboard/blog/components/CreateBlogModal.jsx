"use client";
import { useState } from "react";
import Image from "next/image";
import { BLOG_CATEGORY_OPTIONS } from "@/utils/data/constant";
import { createBlog } from "../actions/create-blog";
import { useToast } from "@/components/ui/Toast";

const validate = (formData) => {
  const errors = {};
  if (!formData.category) errors.category = "Category is required";
  if (!formData.title) errors.title = "Title is required";
  if (!formData.blog) errors.blog = "Description is required";
  return errors;
};

export default function CreateBlogModal({ isOpen, onClose, onSuccess }) {
  const [formErrors, setFormErrors] = useState({});
  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    category: "",
    title: "",
    blog: "",
    xreadnum: 0,
    xreview: 0,
    xtype: "Student",
    image: "",
  });

  // Reset form
  const resetForm = () => {
    setFormData({
      category: "",
      title: "",
      blog: "",
      xreadnum: 0,
      xreview: 0,
      xtype: "Student",
      image: "",
    });
    setFormErrors({});
    setPreviewUrl(null);
    setImage(null);
  };

  // Handle form field changes
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  // Handle file upload
  const onFileUploadChange = (e) => {
    const fileInput = e.target;

    if (!fileInput.files || fileInput.files.length === 0) {
      return;
    }

    const file = fileInput.files[0];

    if (!file.type.startsWith("image")) {
      toast.error("Please select a valid image");
      return;
    }

    setImage(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  // Cancel file upload
  const onCancelFile = (e) => {
    e.preventDefault();
    if (!previewUrl && !image) {
      return;
    }
    setImage(null);
    setPreviewUrl(null);
  };

  // Handle form submission
  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      const errors = validate(formData);
      setFormErrors(errors);

      if (Object.keys(errors).length === 0) {
        let imageUrl = "";

        // Upload image if selected
        if (image) {
          const blogFormData = new FormData();
          blogFormData.append("image", image);

          const response = await fetch(`/api/file/picture`, {
            method: "POST",
            body: blogFormData,
          });

          const result = await response.json();
          imageUrl = result.imageUrl;
        }

        // Create blog using server action
        const result = await createBlog({
          ...formData,
          image: imageUrl,
        });

        if (result.success) {
          resetForm();
          onClose();
          if (onSuccess) onSuccess();
          toast.success("Blog created successfully!");
        } else {
          toast.error(result.message || "Failed to create blog");
        }
      }
    } catch (error) {
      console.error("Blog creation error:", error.message);
      toast.error("Blog creation error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 overflow-y-auto" style={{ zIndex: 9999 }}>
      <div className="min-height-100vh pt-4 px-2 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity">
          <div className="absolute inset-0 bg-gray-900 opacity-75" />
        </div>
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen">
          &#8203;
        </span>

        <div className="inline-block align-center bg-white rounded-lg text-left shadow-xl transform sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
          <form className="p-4" onSubmit={handleSubmit}>
            {/* Category Field */}
            <div className="mb-4">
              <label
                className="block font-bold text-gray-700 mb-2"
                htmlFor="category"
              >
                Blog Category:
              </label>
              <select
                className={`border border-gray-400 focus:border-blue-500 rounded-md p-2 flex-1 w-full ${
                  formErrors.category ? "border-red-300" : ""
                }`}
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                disabled={isLoading}
              >
                <option value="">Select Category</option>
                {BLOG_CATEGORY_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {formErrors.category && (
                <span className="text-red-500 font-semibold">
                  {formErrors.category}
                </span>
              )}
            </div>

            {/* Title Field */}
            <div className="mb-4">
              <label
                className="block font-bold text-gray-700 mb-2"
                htmlFor="title"
              >
                Title:
              </label>
              <input
                className={`border border-gray-400 focus:border-blue-500 rounded-md p-2 flex-1 w-full ${
                  formErrors.title ? "border-red-300" : ""
                }`}
                type="text"
                id="title"
                name="title"
                placeholder="Blog Title"
                value={formData.title}
                onChange={handleChange}
                disabled={isLoading}
              />
              {formErrors.title && (
                <span className="text-red-500 font-semibold">
                  {formErrors.title}
                </span>
              )}
            </div>

            {/* Description Field */}
            <div className="mb-4">
              <label
                className="block font-bold text-gray-700 mb-2"
                htmlFor="blog"
              >
                Description:
              </label>
              <textarea
                className={`appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${
                  formErrors.blog ? "border-red-300" : ""
                }`}
                id="blog"
                name="blog"
                placeholder="Blog Description"
                value={formData.blog}
                onChange={handleChange}
                disabled={isLoading}
                rows={4}
              />
              {formErrors.blog && (
                <span className="text-red-500 font-semibold">
                  {formErrors.blog}
                </span>
              )}
            </div>

            {/* Image Upload Field */}
            <div className="mb-4">
              <label className="block font-bold text-gray-700 mb-2">
                Blog Image
              </label>
              <div className="flex flex-col md:flex-row gap-1.5 md:py-4">
                <div className="flex-grow">
                  {previewUrl ? (
                    <div className="mx-auto w-80">
                      <Image
                        alt="file uploader preview"
                        src={previewUrl}
                        width={180}
                        height={200}
                        className="rounded-md"
                      />
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center h-full py-3 transition-colors duration-150 cursor-pointer hover:text-gray-600">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-14 h-14"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
                        />
                      </svg>
                      <strong className="text-sm font-medium">
                        Select an image
                      </strong>
                      <input
                        className="block w-0 h-0"
                        name="file"
                        type="file"
                        accept="image/*"
                        onChange={onFileUploadChange}
                        disabled={isLoading}
                      />
                    </label>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-2">
              <button
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50"
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? "Creating..." : "Submit"}
              </button>

              {previewUrl && (
                <button
                  type="button"
                  onClick={onCancelFile}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50"
                  disabled={isLoading}
                >
                  Cancel file
                </button>
              )}

              <button
                className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50"
                type="button"
                onClick={handleClose}
                disabled={isLoading}
              >
                Close
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
