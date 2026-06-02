
import { useState } from "react";
import axios from "axios";
import { FcLike } from "react-icons/fc";
import { FaRegComment } from "react-icons/fa";
import { useNavigate } from "react-router";

export default function ImagePost({ post }) {
  const [localPost, setLocalPost] = useState(post);
  const [liked, setLiked] = useState(false);
  const navigate=useNavigate();

  const [isCommentOpen, setIsCommentOpen] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState([]);
  const [commentLoading, setCommentLoading] = useState(false);

  const timeAgo = (date) => {
    const now = new Date();
    const past = new Date(date);
    const diff = Math.floor((now - past) / 1000);

    if (diff < 60) return `${diff} seconds ago`;
    const minutes = Math.floor(diff / 60);
    if (minutes < 60) return `${minutes} minutes ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hours ago`;
    const days = Math.floor(hours / 24);
    if (days < 30) return `${days} days ago`;
    const months = Math.floor(days / 30);
    if (months < 12) return `${months} months ago`;
    const years = Math.floor(months / 12);
    return `${years} years ago`;
  };

  const getTypeBadge = (type) => {
    switch (type) {
      case "image":
        return "bg-blue-100 text-blue-700";
      case "video":
        return "bg-purple-100 text-purple-700";
      case "text":
        return "bg-gray-200 text-orange-100";
      case "poll":
        return "bg-green-100 text-green-700";
      case "milestone":
        return "bg-orange-100 text-orange-700";
      case "achievement":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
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

      setLiked((prev) => !prev);
    } catch (err) {
      console.log(err);
    }
  };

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

  const handleComment = async () => {
    if (!commentText.trim() || commentLoading) return;

    try {
      setCommentLoading(true);

      await axios.post(
        `http://localhost:5000/api/updates/post/${localPost._id}/comments`,
        { text: commentText },
        { withCredentials: true },
      );

      setCommentText("");

      setLocalPost((prev) => ({
        ...prev,
        commentsCount: (prev.commentsCount || 0) + 1,
      }));

      fetchComments();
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
      <div className="bg-white border rounded-2xl shadow-sm overflow-hidden w-full max-w-2xl mx-auto relative">
        <div
          className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold ${getTypeBadge(
            localPost?.type,
          )}`}
        >
          {localPost?.type}
        </div>

        <div className="p-4 flex items-center gap-3">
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
            <h4 className="font-semibold text-sm">
              {localPost?.creator?.username}
            </h4>
            <p className="text-xs text-gray-500">
              {timeAgo(localPost.createdAt)}
            </p>
          </div>
        </div>

        <div className="px-4 pb-3">
          <h2 className="text-lg font-bold">{localPost.title}</h2>
          <p className="text-sm text-gray-600 whitespace-pre-line">
            {localPost.description}
          </p>
        </div>

        {localPost.imageUrl && (
          <img
            src={
              localPost?.imageUrl
                ? localPost.imageUrl.startsWith("http")
                  ? localPost.imageUrl
                  : `http://localhost:5000${localPost.imageUrl}`
                : "https://via.placeholder.com/600x400?text=No+Image"
            }
            className="w-full h-[220px] sm:h-[320px] object-cover"
            alt="post"
          />
        )}

        <div className="px-4 py-3 flex justify-between items-center text-gray-600">
          <button
            onClick={handleLike}
            className="flex items-center gap-2 hover:text-red-500 transition"
          >
            <FcLike size={24} />
            <span>{localPost.likes?.length || 0}</span>
          </button>

          <button
            onClick={openComments}
            className="flex items-center gap-2 hover:text-blue-500 transition"
          >
            <FaRegComment size={22} />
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
                    className="flex gap-3 bg-gray-100 p-2 rounded-xl"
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
                className="px-3 py-1 bg-black text-white rounded-lg"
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
