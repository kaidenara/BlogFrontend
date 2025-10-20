import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import toast from "react-hot-toast";
import { AuthContext } from "../context/AuthContext";
import CommentCard from "../components/CommentCard";

interface Blog {
  id: number;
  title: string;
  content: string;
  author?: { id?: number; name?: string };
  createdAt: string;
}

interface Comment {
  id: number;
  content: string;
  createdAt: string;
  author?: { id?: number; name?: string };
}

export default function BlogDetail() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [blog, setBlog] = useState<Blog | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");

  const [likeCount, setLikeCount] = useState(0);
  const [liked, setLiked] = useState(false);

  // Fetch blog
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await api.get(`/blogs/${id}`);
        setBlog(res.data);
      } catch {
        toast.error("Failed to load blog");
      }
    };
    fetchBlog();
  }, [id]);

  // Fetch comments
  useEffect(() => {
    const fetchComments = async () => {
      try {
        const res = await api.get(`/comments/${id}`);
        setComments(res.data);
      } catch {
        toast.error("Failed to load comments");
      }
    };
    fetchComments();
  }, [id]);

  // Fetch like info (count + user like)
  useEffect(() => {
    const fetchLikes = async () => {
      try {
        // send token only if logged in
        const headers = user
          ? { Authorization: `Bearer ${localStorage.getItem("token")}` }
          : {};
        const res = await api.get(`/likes/blogs/${id}/likes`, { headers });
        setLikeCount(res.data.count);
        setLiked(res.data.likedByUser);
      } catch {
        console.error("Failed to fetch likes");
      }
    };
    fetchLikes();
  }, [id, user]);

  // Handle comment submit
  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) {
      toast.error("Comment cannot be empty");
      return;
    }

    try {
      const res = await api.post(`/comments/${id}`, { content: newComment });
      // Prepend the new comment (server should return comment with author)
      setComments((prev) => [res.data, ...prev]);
      setNewComment("");
      toast.success("Comment added!");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to post comment");
    }
  };

  // Handlers passed to CommentCard (update/delete)
  const handleUpdateComment = (updated: Comment) => {
    setComments((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
  };

  const handleDeleteComment = (deletedId: number) => {
    setComments((prev) => prev.filter((c) => c.id !== deletedId));
  };

  // Toggle like
  const handleLike = async () => {
    if (!user) {
      toast.error("Please login to like");
      return;
    }

    try {
      const res = await api.post(`/likes/blogs/${id}/like`);
      setLiked(res.data.liked);
      setLikeCount((prev) => (res.data.liked ? prev + 1 : prev - 1));
    } catch {
      toast.error("Failed to toggle like");
    }
  };

  if (!blog) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-500">
        Loading blog...
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      {/* Blog Header */}
      <h1 className="text-3xl font-bold mb-3">{blog.title}</h1>
      <p className="text-gray-600 mb-6">
        By <span className="font-medium">{blog.author?.name}</span> ·{" "}
        {new Date(blog.createdAt).toLocaleDateString()}
      </p>

      {/* Blog Content */}
      <div className="prose max-w-none mb-10">
        <p>{blog.content}</p>
      </div>

      {/* Like Button */}
      <div className="flex items-center gap-2 mb-6">
        <button
          onClick={handleLike}
          className={`px-4 py-2 rounded-lg text-white transition ${
            liked ? "bg-green-500" : "bg-gray-400"
          }`}
        >
          {liked ? "❤️ Liked" : "🤍 Like"}
        </button>
        <span className="text-gray-600">{likeCount} Likes</span>
      </div>

      {/* Comments Section */}
      <div className="border-t pt-6">
        <h2 className="text-xl font-semibold mb-4">Comments</h2>

        {/* Add Comment Form */}
        {user ? (
          <form
            onSubmit={handleSubmitComment}
            className="mb-6 flex flex-col gap-3"
          >
            <textarea
              className="border border-gray-300 rounded-lg p-2 w-full focus:ring focus:ring-blue-200"
              placeholder="Write a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />
            <button
              type="submit"
              className="self-end bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
            >
              Post Comment
            </button>
          </form>
        ) : (
          <p className="text-gray-500 mb-6">
            Please <span className="text-blue-500 font-semibold">login</span> to
            comment.
          </p>
        )}

        {/* Comments List */}
        {comments.length === 0 ? (
          <p className="text-gray-500">No comments yet. Be the first!</p>
        ) : (
          <div className="space-y-4">
            {comments.map((com) => (
              <CommentCard
                key={com.id}
                comment={com}
                user={user}
                onUpdate={handleUpdateComment}
                onDelete={handleDeleteComment}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
