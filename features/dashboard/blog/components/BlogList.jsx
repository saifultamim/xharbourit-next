"use client";

import { useRouter } from "next/navigation";

export default function BlogList({ blogs, isLoading, noData }) {
  const router = useRouter();
  const handleView = (blogId) => {
    // Navigate to view blog page or open modal
    router.push(`/dashboard/blog/view/${blogId}`);
  };

  const handleEdit = (blogId) => {
    // Navigate to edit blog page
    router.push(`/dashboard/blog/edit/${blogId}`);
  };

  if (isLoading) {
    return (
      <div className="text-center my-8">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        <p className="text-gray-600 mt-2">Loading blogs...</p>
      </div>
    );
  }

  if (noData) {
    return (
      <div className="text-center text-red-500 font-semibold py-8">
        <svg
          className="mx-auto h-12 w-12 text-gray-400 mb-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
        <p>No blogs found for the selected category</p>
        <p className="text-sm text-gray-500 mt-1">
          Try selecting a different category
        </p>
      </div>
    );
  }

  if (!blogs || blogs.length === 0) {
    return (
      <div className="text-center text-gray-500 py-8">
        <svg
          className="mx-auto h-12 w-12 text-gray-400 mb-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
        <p>Select a category to view blogs</p>
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto">
      <table className="border-collapse border w-full bg-white rounded-lg shadow-sm">
        <thead className="text-left bg-gray-50">
          <tr>
            <th className="border border-gray-300 p-3 font-semibold text-gray-700">
              SL.
            </th>
            <th className="border border-gray-300 p-3 font-semibold text-gray-700">
              Title
            </th>
            <th className="border border-gray-300 p-3 font-semibold text-gray-700">
              Category
            </th>
            <th className="border border-gray-300 p-3 font-semibold text-gray-700">
              Author
            </th>
            <th className="border border-gray-300 p-3 font-semibold text-gray-700">
              Status
            </th>
            <th className="border border-gray-300 p-3 font-semibold text-gray-700">
              Created Date
            </th>
            <th className="border border-gray-300 p-3 font-semibold text-gray-700">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {blogs.map((blog, index) => (
            <tr key={blog.xsl || index} className="hover:bg-gray-50">
              <td className="border border-gray-300 p-3">{index + 1}</td>
              <td className="border border-gray-300 p-3">
                <div className="max-w-xs">
                  <p className="font-medium text-gray-900 truncate">
                    {blog.xtitle || "Untitled"}
                  </p>
                  {blog.xblog && (
                    <p className="text-sm text-gray-500 truncate mt-1">
                      {blog.xblog.substring(0, 100)}...
                    </p>
                  )}
                </div>
              </td>
              <td className="border border-gray-300 p-3">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {blog.xcategory || "Uncategorized"}
                </span>
              </td>
              <td className="border border-gray-300 p-3">
                <div>
                  <p className="font-medium text-gray-900">
                    {blog.xname || "Unknown"}
                  </p>
                  {blog.zemail && (
                    <p className="text-sm text-gray-500">{blog.zemail}</p>
                  )}
                </div>
              </td>
              <td className="border border-gray-300 p-3">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    blog.xstatus === "Published"
                      ? "bg-green-100 text-green-800"
                      : blog.xstatus === "Draft"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {blog.xstatus || "Draft"}
                </span>
              </td>
              <td className="border border-gray-300 p-3 text-sm text-gray-500">
                {blog.ztime ? new Date(blog.ztime).toLocaleDateString() : "N/A"}
              </td>
              <td className="border border-gray-300 p-3">
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleView(blog.xsl)}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    View
                  </button>
                  {/* <button
                    onClick={() => handleEdit(blog.xsl)}
                    className="text-green-600 hover:text-green-800 text-sm font-medium"
                  >
                    Edit
                  </button> */}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {blogs.length > 0 && (
        <div className="mt-4 text-sm text-gray-600 text-center">
          Showing {blogs.length} blog{blogs.length !== 1 ? "s" : ""}
        </div>
      )}
    </div>
  );
}
