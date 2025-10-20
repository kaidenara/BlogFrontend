import { useState } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";

interface Author {
  id?: number;
  name?: string;
}

interface Comment {
  id: number;
  content: string;
  createdAt: string;
  author?: Author;
}

interface CommentCardProps {
  comment: Comment;
  user: any;
  onUpdate: (updated: Comment) => void;
  onDelete: (id: number) => void;
}

export default function CommentCard({
  comment,
  user,
  onUpdate,
  onDelete,
}: CommentCardProps) {
  const [editing, setEditing] = useState(false);
  const [content, setContent] = useState(comment.content);

  const handleSave = async () => {
    if (!content.trim()) {
      toast.error("Comment cannot be empty");
      return;
    }

    try {
      const res = await api.put(`/comments/${comment.id}`, { content });
      onUpdate(res.data);
      setEditing(false);
      toast.success("Comment updated!");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to update comment");
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this comment?")) return;

    try {
      await api.delete(`/comments/${comment.id}`);
      onDelete(comment.id);
      toast.success("Comment deleted!");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to delete comment");
    }
  };

  // Decide if current user can edit/delete:
  const canModify =
    user?.role === "ADMIN" || (user?.id !== undefined && comment.author?.id === user.id);

    // console.log("User", user, "Comment", comment);
  return (
    <div className="bg-gray-100 p-3 rounded-lg shadow-sm border">
      <p className="font-semibold">{comment.author?.name || "Unknown"}</p>

      {editing ? (
        <div className="flex flex-col gap-2">
          <textarea
            className="border border-gray-300 rounded-lg p-2 w-full focus:ring focus:ring-blue-200"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="bg-green-500 text-white px-2 py-1 rounded"
            >
              Save
            </button>
            <button
              onClick={() => {
                setEditing(false);
                setContent(comment.content);
              }}
              className="bg-gray-300 px-2 py-1 rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <p className="text-gray-700">{comment.content}</p>
      )}

      <p className="text-xs text-gray-400">
        {new Date(comment.createdAt).toLocaleString()}
      </p>

      {canModify && !editing && (
        <div className="flex gap-2 mt-1">
          <button
            onClick={() => setEditing(true)}
            className="text-yellow-600 text-sm"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            className="text-red-600 text-sm"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}