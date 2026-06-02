import { useEffect, useState } from "react";
import axios from "axios";
import { FaComment, FaRegComment } from "react-icons/fa";
import { SlLike } from "react-icons/sl";
import { FcLike } from "react-icons/fc";
import { useNavigate } from "react-router-dom";
export default function PollPost({ post }) {
  const navigate = useNavigate();
  console.log(post);
  const timeAgo = (date) => {
    const now = new Date();
    const past = new Date(date);
    const diff = Math.floor((now - past) / 1000); // seconds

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
  const [selected, setSelected] = useState(null);
  const [localPost, setLocalPost] = useState(post);

  const [loading, setLoading] = useState(false);
  const [liking, setLiking] = useState(false);
  console.log(post);

  const [isCommentOpen, setIsCommentOpen] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [commentLoading, setCommentLoading] = useState(false);
  const [comments, setComments] = useState([]);
  const [commentsLoading, setCommentsLoading] = useState(false);

  const fetchComments = async () => {
    try {
      setCommentsLoading(true);

      const res = await axios.get(
        `http://localhost:5000/api/updates/post/${localPost._id}/comments`,
        { withCredentials: true },
      );
      console.log(res.data);

      setComments(res.data || []);
    } catch (err) {
      console.log(err.response?.data?.message || err.message);
    } finally {
      setCommentsLoading(false);
    }
  };
  useEffect(() => {
    fetchComments();
  }, [localPost._id]);

  const openComments = async () => {
    setIsCommentOpen(true);
    await fetchComments();
  };

  const handleLike = async () => {
    if (liking) return;

    try {
      setLiking(true);

      const res = await axios.post(
        `http://localhost:5000/api/updates/post/${localPost._id}/like`,
        {},
        { withCredentials: true },
      );

      setLocalPost((prev) => ({
        ...prev,
        likes: res.data.likes || [],
      }));
    } catch (err) {
      console.log(err.response?.data?.message || err.message);
    } finally {
      setLiking(false);
    }
  };

  const totalVotes =
    localPost.pollOptions?.reduce((acc, opt) => acc + (opt.votes || 0), 0) || 0;

  const handleVote = async (index) => {
    if (selected !== null || loading) return;

    try {
      setLoading(true);

      const optionId = localPost.pollOptions[index]._id;

      const res = await axios.post(
        "http://localhost:5000/api/updates/poll/vote",
        {
          updateId: localPost._id,
          optionId,
        },
        { withCredentials: true },
      );

      setLocalPost(res.data.data);
      setSelected(index);
    } catch (err) {
      console.log(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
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
      console.log(err.response?.data?.message || err.message);
    } finally {
      setCommentLoading(false);
    }
  };

  return (
    <>
      {/* CARD */}
      <div className="relative bg-white border rounded-3xl p-5 shadow-sm max-w-3xl mx-auto">
        <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold bg-purple-900 text-purple">
          {localPost?.type}
        </div>
        {/* HEADER */}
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

        <h2 className="font-bold text-lg mb-2">{localPost.title}</h2>

        <p className="text-gray-600 mb-4">{localPost.description}</p>

        <p className="font-semibold mb-3">{localPost.pollQuestion}</p>

        <div className="space-y-3">
          {localPost.pollOptions?.map((opt, idx) => {
            const percent =
              totalVotes === 0 ? 0 : Math.round((opt.votes / totalVotes) * 100);

            return (
              <div
                key={opt._id}
                onClick={() => handleVote(idx)}
                className={`border p-3 rounded-xl cursor-pointer ${
                  selected === idx ? "bg-gray-100" : "hover:bg-gray-50"
                }`}
              >
                <div className="flex justify-between">
                  <span>{opt.text}</span>
                  <span className="text-gray-500">
                    {opt.votes} votes ({percent}%)
                  </span>
                </div>

                <div className="h-2 bg-gray-200 rounded-full mt-2">
                  <div
                    className="h-2 bg-black rounded-full"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* ACTIONS */}
        <div className="flex justify-between mt-5 text-sm">
          <button onClick={handleLike}>
            <FcLike size={27} /> {localPost.likes?.length || 0}
          </button>
          

          <button onClick={openComments}>
            <FaRegComment size={27} /> {localPost.commentsCount || 0}
          </button>
          <button
            onClick={() => navigate(`/supporter/payments/${post.creator?._id}`)}
            className="flex items-center gap-2 text-purple-600 hover:text-purple-700 bg-purple-50 hover:bg-purple-100 px-3 py-1.5 rounded-full transition active:scale-95"
          >
            💜 <span className="text-sm font-medium">Support</span>
          </button>
        </div>
      </div>

      {/* COMMENTS MODAL */}
      {isCommentOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white w-[90%] max-w-md p-5 rounded-2xl">
            <h2 className="font-bold mb-3">Comments</h2>

            <div className="max-h-60 overflow-y-auto space-y-3 mb-3 pr-1 scrollbar-hide">
              {commentsLoading ? (
                <p>Loading...</p>
              ) : comments.length === 0 ? (
                <p>No comments</p>
              ) : (
                comments.map((c) => (
                  <div
                    key={c._id}
                    className="flex gap-3 bg-gray-100 p-3 rounded-xl"
                  >
                    {/* PROFILE IMAGE */}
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

                    {/* COMMENT CONTENT */}
                    <div className="flex-1">
                      <p className="font-semibold text-sm">
                        {c.user?.username || "User"}
                      </p>

                      <p className="text-sm text-gray-700">{c.text}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* INPUT */}
            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="w-full border p-2 rounded-xl h-20"
              placeholder="Write comment..."
            />

            <div className="flex justify-end gap-3 mt-3">
              <button onClick={() => setIsCommentOpen(false)}>Close</button>

              <button onClick={handleComment}>
                {commentLoading ? "Posting..." : "Post"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
