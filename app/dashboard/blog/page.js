"use client";
import { useState } from "react";
import CreateBlogModal from "@/features/dashboard/blog/components/CreateBlogModal";
import BlogFilter from "@/features/dashboard/blog/components/BlogFilter";
import BlogList from "@/features/dashboard/blog/components/BlogList";
import { listBlogs } from "@/features/dashboard/blog/actions/list-blog";

export default function Blog() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [blogData, setBlogData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [noData, setNoData] = useState(false);

  // Handle search functionality
  const handleSearch = async (category) => {
    setIsLoading(true);
    setNoData(false);

    try {
      const result = await listBlogs(category);

      if (result.success) {
        if (result.data.length === 0) {
          setNoData(true);
          setBlogData([]);
        } else {
          setBlogData(result.data);
          setNoData(false);
        }
      } else {
        console.error("Error fetching blogs:", result.message);
        setNoData(true);
        setBlogData([]);
      }
    } catch (error) {
      console.error("Error fetching blog data:", error.message);
      setNoData(true);
      setBlogData([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-md p-4">
      {/* Header with Create Blog Button */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Blog Management</h1>
          <p className="text-gray-600 mt-1">
            Create and manage your blog posts
          </p>
        </div>
        <button
          className="border py-2 rounded-lg px-4 bg-primary text-white font-semibold hover:bg-primary/90 transition-colors"
          onClick={() => setIsModalOpen(true)}
        >
          Create Blog
        </button>
      </div>

      {/* Blog Filter Component */}
      <BlogFilter onSearch={handleSearch} isLoading={isLoading} />

      {/* Blog List Component */}
      <BlogList blogs={blogData} isLoading={isLoading} noData={noData} />

      {/* Create Blog Modal */}
      <CreateBlogModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
