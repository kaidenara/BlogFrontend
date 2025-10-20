import React from "react";
import { Link } from "react-router-dom";

interface Blog {
  id: number;
  title: string;
  content: string;
  author: { name: string; email: string };
}

interface BlogCardProps {
  blog: Blog;
  isAdmin?: boolean;
  onEdit?: (blog: Blog) => void;
  onDelete?: (id: number) => void;
  expanded?: boolean;
  onToggleExpand?: (id: number) => void;
}

const BlogCard: React.FC<BlogCardProps> = ({
  blog,
  isAdmin,
  //  = false,
  onEdit,
  onDelete,
  expanded = false,
}) => {
  const preview =
    blog.content.length > 150
      ? blog.content.substring(0, 150) + "..."
      : blog.content;

  return (
    <div className="w-full">
      <div className="bg-white p-4 rounded-xl shadow flex justify-between items-start">
        <div>
          <Link
            to={`/blog/${blog.id}`}
            state={{ from: isAdmin ? "/admin" : "/user" }}
            className="text-blue-500 hover:underline mt-2 block"
          >
            {blog.title}
          </Link>
          <p className="text-gray-700 mb-2">
            {expanded ? blog.content : preview}
          </p>

          {blog.content.length > 150 && (
            <Link
              to={`/blog/${blog.id}`}
              state={{ from: isAdmin ? "/admin" : "/user" }}
              className="text-blue-500 hover:underline mt-2 block"
            >
              Read More →
            </Link>
          )}

          <p className="text-sm text-gray-500 mt-2">
            ✍️ By {blog.author?.name} ({blog.author?.email})
          </p>
        </div>

        {isAdmin && (
          <div className="flex space-x-2 ml-4">
            <button
              onClick={() => onEdit && onEdit(blog)}
              className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete && onDelete(blog.id)}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogCard;
