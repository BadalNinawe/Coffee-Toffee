import { useState } from "react";
import axios from "axios";
import { FcLike } from "react-icons/fc";
import { FaRegComment } from "react-icons/fa";
import { GiOnTarget } from "react-icons/gi";
import { useNavigate } from "react-router";

export default function MilestonePost({ post }) {
  const navigate=useNavigate();
  const [localPost, setLocalPost] = useState(post);
  const [isCommentOpen, setIsCommentOpen] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState([]);
  const [commentLoading, setCommentLoading] = useState(false);

  if (!localPost) return null;

  const timeAgo = (date) => {
    const now = new Date();
    const past = new Date(date);
    const diff = Math.floor((now - past) / 1000);

    if (diff < 60) return `${diff} sec ago`;
    const minutes = Math.floor(diff / 60);
    if (minutes < 60) return `${minutes} min ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hr ago`;
    const days = Math.floor(hours / 24);
    return `${days} days ago`;
  };
  const handleLike = async () => {
    try {
      const res = await axios.post(
        `http://localhost:5000/api/updates/post/${localPost._id}/like`,
        {},
        { withCredentials: true },
      );

      setLocalPost((prev) => ({
        ...prev,
        likes: res.data.likes,
      }));
    } catch (err) {
      console.log(err);
    }
  };

  // ================= FETCH COMMENTS =================
  const fetchComments = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/updates/post/${localPost._id}/comments`,
        { withCredentials: true },
      );

      setComments(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  // ================= ADD COMMENT =================
  const handleComment = async () => {
    if (!commentText.trim()) return;

    try {
      setCommentLoading(true);

      await axios.post(
        `http://localhost:5000/api/updates/post/${localPost._id}/comments`,
        { text: commentText },
        { withCredentials: true },
      );

      setCommentText("");
      fetchComments();

      setLocalPost((prev) => ({
        ...prev,
        commentsCount: (prev.commentsCount || 0) + 1,
      }));
    } catch (err) {
      console.log(err);
    } finally {
      setCommentLoading(false);
    }
  };

  const openComments = () => {
    setIsCommentOpen(true);
    fetchComments();
  };

  return (
    <>
      <div className="relative  bg-white border rounded-3xl p-4 sm:p-6 shadow-sm w-full max-w-3xl mx-auto">
        <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold bg-orange-700 text-orange">
          {localPost?.type}
        </div>

        <div className="flex items-center gap-3 mb-4">
          <img
            src={
              localPost?.creator?.profilePic
                ? localPost.creator.profilePic.startsWith("http")
                  ? localPost.creator.profilePic
                  : `http://localhost:5000${localPost.creator.profilePic}`
                : "https://i.pravatar.cc/100"
            }
            className="w-10 h-10 rounded-full object-cover"
            alt="profile"
          />

          <div>
            <h4 className="font-semibold">
              {localPost.creator?.username || "Unknown"}
            </h4>

            <p className="text-xs text-gray-500">
              {timeAgo(localPost.createdAt)}
            </p>
          </div>
        </div>

        <h2 className="text-lg sm:text-xl font-bold mb-2">{localPost.title}</h2>

        <p className="text-gray-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
          {localPost.description}
        </p>

        <div className="mt-5 bg-gradient-to-r from-yellow-50 to-orange-50 border rounded-2xl p-4 sm:p-5">
          <div className="flex items-center gap-2 text-gray-800 font-semibold text-sm sm:text-base">
            <GiOnTarget size={22} className="text-orange-500" />
            <span>{localPost.milestoneLabel || "Milestone"}</span>
          </div>

          <p className="text-xl sm:text-2xl font-bold text-orange-600 mt-2">
            {localPost.milestoneValue}
          </p>
        </div>

        {/* ACTIONS */}
        <div className="flex items-center justify-between mt-5 text-gray-600">
          {/* LIKE */}
          <button
            onClick={handleLike}
            className="flex items-center gap-2 hover:text-red-500 transition"
          >
            <FcLike size={27} />
            <span>{localPost.likes?.length || 0}</span>
          </button>

          {/* COMMENT */}
          <button
            onClick={openComments}
            className="flex items-center gap-2 hover:text-blue-500 transition"
          >
            <FaRegComment size={27} />
            <span>{localPost.commentsCount || 0}</span>
          </button>
          <button
            onClick={() => navigate(`/supporter/payments/${post.creator?._id}`)}
            className="flex items-center gap-2 text-purple-600 hover:text-purple-700 bg-purple-50 hover:bg-purple-100 px-3 py-1.5 rounded-full transition active:scale-95"
          >
            💜 <span className="text-sm font-medium">Support</span>
          </button>
        </div>
      </div>

      {isCommentOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-[90%] max-w-md p-5 rounded-2xl">
            <h2 className="font-bold mb-3">Comments</h2>

            <div className="max-h-60 overflow-y-auto space-y-3 mb-3">
              {comments.length === 0 ? (
                <p className="text-sm text-gray-400">No comments yet</p>
              ) : (
                comments.map((c) => (
                  <div
                    key={c._id}
                    className="flex gap-2 bg-gray-100 p-2 rounded-xl"
                  >
                    <img
                      src={
                        c?.user?.profilePic
                          ? c.user.profilePic.startsWith("http")
                            ? c.user.profilePic
                            : `http://localhost:5000${c.user.profilePic}`
                          : "https://i.pravatar.cc/100"
                      }
                      className="w-8 h-8 rounded-full object-cover"
                      alt="user"
                    />

                    <div>
                      <p className="font-semibold text-sm">
                        {c.user?.username}
                      </p>
                      <p className="text-sm text-gray-700">{c.text}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="w-full border p-2 rounded-xl h-20"
              placeholder="Write comment..."
            />

            <div className="flex justify-end gap-3 mt-3">
              <button onClick={() => setIsCommentOpen(false)}>Close</button>

              <button
                onClick={handleComment}
                disabled={commentLoading}
                className="text-blue-600"
              >
                {commentLoading ? "Posting..." : "Post"}
              </button>
              
            </div>
          </div>
        </div>
      )}
    </>
  );
}
