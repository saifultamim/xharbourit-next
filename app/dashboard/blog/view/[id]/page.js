"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";

export default function ViewBlog() {
  const params = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await fetch(`/api/blog/${params.id}`);
        if (response.ok) {
          const blogData = await response.json();
          setBlog(blogData);
        } else {
          setError("Blog not found");
        }
      } catch (err) {
        setError("Failed to load blog");
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchBlog();
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <p className="text-gray-600 mt-2">Loading blog...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center text-red-600">
            <h1 className="text-2xl font-bold mb-4">Error</h1>
            <p>{error}</p>
            <button
              onClick={() => router.back()}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">
              Blog Not Found
            </h1>
            <button
              onClick={() => window.close()}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                  blog.xstatus === "Published"
                    ? "bg-green-100 text-green-800"
                    : blog.xstatus === "Draft"
                    ? "bg-yellow-100 text-yellow-800"
                    : "bg-gray-100 text-gray-800"
                }`}
              >
                {blog.xstatus || "Draft"}
              </span>
            </div>
            <button
              onClick={() => window.close()}
              className="text-gray-500 hover:text-gray-700"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {blog.xtitle}
          </h1>

          <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
            <div className="flex items-center">
              <span className="font-medium">Author:</span>
              <span className="ml-1">{blog.xname}</span>
            </div>
            <div className="flex items-center">
              <span className="font-medium">Category:</span>
              <span className="ml-1">{blog.xcategory}</span>
            </div>
            <div className="flex items-center">
              <span className="font-medium">Published:</span>
              <span className="ml-1">
                {blog.ztime ? new Date(blog.ztime).toLocaleDateString() : "N/A"}
              </span>
            </div>
            <div className="flex items-center">
              <span className="font-medium">Reads:</span>
              <span className="ml-1">{blog.xreadnum || 0}</span>
            </div>
          </div>
        </div>

        {/* Blog Image */}
        {blog.ximage && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <Image
              src={blog.ximage}
              alt={blog.xtitle}
              width={800}
              height={400}
              className="w-full h-auto rounded-lg"
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
          </div>
        )}

        {/* Blog Content */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div
            className="prose max-w-none"
            dangerouslySetInnerHTML={{ __html: blog.xblog }}
          />
        </div>

        {/* Footer Actions */}
        <div className="mt-6 text-center">
          <button
            onClick={() => router.back()}
            className="px-6 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 mr-4"
          >
            Close
          </button>
          <button
            onClick={() => router.push(`/dashboard/blog/edit/${blog.xsl}`)}
            className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Edit Blog
          </button>
        </div>
      </div>
    </div>
  );
}
