"use client";
import React, { useEffect, useState, useCallback, useRef } from "react";
import { FaComment } from "react-icons/fa";
import { Icons } from "@/components/Icon";
import { Filter } from "./Filter";
import { ProfileImagePost } from "./ProfileImagePost";
import { Comment } from "./comment/Comment";
import { POST_STATUS } from "@/utils/data/constant";
import { getSupportPostList } from "../actions/support-post-list";

export const Posts = ({ setIsAction, isAction }) => {
  const session = { data: { user: { id: 1 } } };
  const [posts, setPosts] = useState(null);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filter, setFilter] = useState("All");
  const [counts, setCounts] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const observer = useRef();
  const lastPostRef = useRef(null);
  const [showComments, setShowComments] = useState(false);
  const [commentIndex, setCommentIndex] = useState(null);
  const [expendedPosts, setExpendedPosts] = useState({});
  const [showCommentsLoading, setShowCommentsLoading] = useState(false);

  // Handle filter change
  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    setPage(1); // Reset to first page when filter changes
    setPosts(null); // Clear existing posts
  };

  const fetchPostL = useCallback(async () => {
    try {
      setFetchLoading(true);
      const res = await getSupportPostList(filter, page, limit);
      setFetchLoading(false);
      setCounts(res?.data?.counts);

      // Append new posts or set initial posts
      setPosts((prevPosts) =>
        page === 1
          ? res?.data?.supportPosts
          : [...(prevPosts || []), ...res?.data?.supportPosts]
      );

      // Check if there are more posts
      setHasMore(res?.data?.hasMore || false);
    } catch (error) {
      console.error(error.message);
      setFetchLoading(false);
    }
  }, [session?.data?.user?.id, page, limit, filter]);

  // Intersection Observer callback
  const loadMore = useCallback(
    (entries) => {
      const target = entries[0];
      if (target.isIntersecting && hasMore && !fetchLoading) {
        setPage((prevPage) => prevPage + 1);
      }
    },
    [hasMore, fetchLoading]
  );

  // Setup Intersection Observer
  useEffect(() => {
    observer.current = new IntersectionObserver(loadMore, {
      root: null,
      rootMargin: "0px",
      threshold: 1.0,
    });

    if (lastPostRef.current) {
      observer.current.observe(lastPostRef.current);
    }

    return () => {
      if (observer.current) observer.current.disconnect();
    };
  }, [loadMore]);

  // Fetch posts when page, filter, or limit changes
  useEffect(() => {
    if (isAction && session?.data?.user.id) fetchPostL();
  }, [fetchPostL, isAction, session?.data?.user.id]);

  const toggleShowMore = (postId) => {
    setExpendedPosts((prevState) => ({
      ...prevState,
      [postId]: !prevState[postId],
    }));
  };

  const fetchComments = async (postId) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 700));
    } catch (error) {
      console.error("Failed to fetch comments:", error);
    }
  };

  const handleClickComment = (_post, _index) => {
    if (_post?.xstatus === "Pending") return;

    if (commentIndex === _index) {
      setCommentIndex(null);
      setShowComments(null);
      setShowCommentsLoading(false);
    } else {
      setCommentIndex(_index);
      setShowComments(_index);
      setShowCommentsLoading(true);
      fetchComments(_post?.xsl).then(() => {
        setShowCommentsLoading(false);
      });
    }
  };

  const postsRender = (_posts = []) => {
    if (fetchLoading) return <SkeletonCard />;
    if (_posts?.length === 0) return <NoPostsFound />;
    return _posts?.map((post, index) => (
      <div
        key={post.xsl}
        ref={index === _posts.length - 1 ? lastPostRef : null}
      >
        <div
          key={index}
          className={`bg-slate-50 relative border-2 border-gray-300 rounded-xl mb-4 shadow-[0_2px_10px_3px_rgba(0,0,0,0.1)]`}
        >
          {/* Question status */}
          {post?.xstatus == "Solved" && (
            <div className="absolute top-3 flex flex-col items-center justify-center rounded-full p-1 right-4 bg-[#38b34a]">
              <Icons.check className="text-white" />
            </div>
          )}
          {post?.xstatus == "Pending" && (
            <div className="absolute top-4 flex items-center justify-center rounded shadow-sm px-3 py-[2px] right-4 text-gray-600 text-[12px]">
              Pending
              <span className="animate-pulse delay-100 text-red-300">.</span>
              <span className="animate-bounce delay-200 text-red-500">.</span>
              <span className="animate-ping delay-300 text-red-700">.</span>
            </div>
          )}

          {/* User info */}
          <div className="flex px-4">
            <div className="absolute top-[-15px] left-[6%]">
              <div className="w-[80px] h-[80px] rounded-full bg-slate-100">
                <ProfileImagePost question={post} />
              </div>
            </div>

            <div className="ml-[23%] max-sm:ml-[30%] mt-2">
              <h4 className="text-lg font-bold text-[#050506] max-sm:text-[12px]">
                {post?.edustudent?.xstuname}
              </h4>
              <p className="text-[12px] text-gray-900 max-sm:text-[9px]">
                {" "}
                {"Student, Harbour IT"}
              </p>
              <p className="text-[12px] text-gray-900 max-sm:text-[9px]">
                Student ID: {post?.xstudent}
              </p>
            </div>
          </div>
          {/* content  */}
          <div className="px-4 py-5">
            {post?.xmessage?.length > 300 ? (
              <div>
                <div
                  id="quilljs-editor"
                  dangerouslySetInnerHTML={{
                    __html: expendedPosts[post.xsl || ""]
                      ? post.xmessage
                      : post.xmessage.slice(0, 300) + "...",
                  }}
                />
                <button
                  onClick={() => toggleShowMore(post?.xsl)}
                  className="text-blue-500 text-[12px] md:text-[14px] hover:underline"
                >
                  {expendedPosts[post.xsl || ""] ? "Show Less" : "Show More"}
                </button>
              </div>
            ) : (
              <div
                id="quilljs-editor"
                dangerouslySetInnerHTML={{ __html: post.xmessage }}
              />
            )}
          </div>
          {/* action section  */}
          <div
            className={`${
              post?.xstatus == POST_STATUS.PENDING
                ? "bg-red-400/40"
                : "bg-red-400"
            } text-sm max-sm:text-[10px] py-2 px-6  text-white flex justify-between items-center rounded-xl`}
          >
            <div
              className={`${
                post?.xstatus == POST_STATUS.PENDING ? "" : "cursor-pointer"
              } w-fit flex items-center gap-1`}
              onClick={() => handleClickComment(post, index)}
            >
              <div className="flex items-center gap-2">
                <button className="h-5 w-5 flex justify-center items-center rounded-full">
                  <FaComment className="text-white text-[18px]" />
                </button>
                <div className="flex items-center gap-1 text-sm">
                  <span>Comments</span>{" "}
                  <span className="ml-1">
                    ({post?.support_post_comment?.length || 0})
                  </span>
                </div>
              </div>
            </div>
          </div>
          {/* comment section  */}
          {commentIndex === index && showComments !== null && (
            <Comment
              setIsAction={setIsAction}
              isAction={isAction}
              post={post}
              showCommentsLoading={showCommentsLoading}
            />
          )}
        </div>
      </div>
    ));
  };

  return (
    <div>
      <div>
        <Filter
          filter={filter}
          setFilter={handleFilterChange}
          counts={counts}
        />
      </div>
      <div className="max-w-[600px] mx-auto mt-14 flex flex-col gap-6">
        {postsRender(posts)}
      </div>
    </div>
  );
};

const SkeletonCard = () => {
  return (
    <div className="flex flex-col gap-6">
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className={`bg-slate-50 relative border-2 border-gray-300 rounded-xl mb-4 shadow-[0_2px_10px_3px_rgba(0,0,0,0.1)] animate-pulse`}
        >
          {/* Question status */}
          <div className="absolute top-3 right-4 flex flex-col items-center justify-center rounded-full p-1 bg-slate-200">
            <div className="w-6 h-6 bg-slate-100 rounded-full"></div>
          </div>

          {/* User info */}
          <div className="flex px-4">
            <div className="absolute top-[-15px] left-[6%]">
              <div className="w-[80px] h-[80px] rounded-full bg-slate-100 animate-pulse"></div>
            </div>

            <div className="ml-[23%] max-sm:ml-[30%] mt-2">
              <div className="w-24 h-5 bg-slate-100 animate-pulse mb-2"></div>
              <div className="w-32 h-4 bg-slate-100 animate-pulse mb-1"></div>
              <div className="w-40 h-4 bg-slate-100 animate-pulse"></div>
            </div>
          </div>

          {/* Content */}
          <div className="px-4 py-5">
            <div className="w-full h-5 bg-slate-100 animate-pulse mb-2"></div>
            <div className="w-20 h-5 bg-slate-100 animate-pulse"></div>
          </div>

          {/* Action section */}
          <div className="bg-red-400/40 text-sm max-sm:text-[10px] py-2 px-6 text-white flex justify-between items-center rounded-xl">
            <div className="w-24 h-5 bg-slate-100/50 animate-pulse"></div>
            <div className="w-12 h-5 bg-slate-100/50 animate-pulse"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

const NoPostsFound = () => {
  return (
    <div className="flex justify-center items-center min-h-[50vh]">
      <div className="flex flex-col items-center gap-6 bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 rounded-2xl px-8 py-12 min-w-[400px] mx-auto shadow-sm hover:shadow-md transition-shadow duration-300">
        <div className="relative">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mb-2">
            <svg
              className="w-10 h-10 text-blue-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center">
            <svg
              className="w-3 h-3 text-orange-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>

        <div className="text-center space-y-2">
          <h3 className="text-xl font-semibold text-gray-800">
            No Support Posts Found
          </h3>
          <p className="text-gray-500 text-sm max-w-sm leading-relaxed">
            There are currently no support posts to display. Posts will appear
            here once they are created.
          </p>
        </div>
      </div>
    </div>
  );
};

Posts.displayName = "Posts";
