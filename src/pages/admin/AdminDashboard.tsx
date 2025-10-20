import toast from "react-hot-toast";

import { useEffect, useState, useContext } from "react";
import api from "../../api/axios";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import BlogCard from "../../components/BlogCard";

interface Blog {
  id: number;
  title: string;
  content: string;
  author: { name: string; email: string };
}

export default function AdminDashboard() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  const [expandedBlogs, setExpandedBlogs] = useState<number[]>([]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const toggleReadMore = (id: number) => {
    if (expandedBlogs.includes(id)) {
      setExpandedBlogs(expandedBlogs.filter((blogId) => blogId !== id));
    } else {
      setExpandedBlogs([...expandedBlogs, id]);
    }
  };

  // Fetch blogs
  const fetchBlogs = async () => {
    try {
      const res = await api.get("/blogs");
      setBlogs(res.data);
    } catch (err) {
      console.error("Failed to load blogs:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // Create or Update blog
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editId) {
        await api.put(`/blogs/${editId}`, { title, content });
        toast.success("Blog updated successfully!");
      } else {
        await api.post("/blogs", { title, content });
        toast.success("Blog created successfully!");
      }
      setTitle("");
      setContent("");
      setEditId(null);
      fetchBlogs();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Something went wrong!");
    }
  };

  if (loading) {
    return <p className="text-center mt-10 text-gray-500">Loading blogs...</p>;
  }

  // ✅ Handle Delete
  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this blog?")) return;

    try {
      await api.delete(`/blogs/${id}`);
      setBlogs((prev) => prev.filter((b) => b.id !== id));
      toast.success("Blog deleted successfully");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to delete blog");
    }
  };

  // ✅ Handle Edit
  const handleEdit = (blog: Blog) => {

    setEditId(blog.id);
    setTitle(blog.title);
    setContent(blog.content);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      {/* Header */}
      <div className="flex justify-between items-center max-w-4xl mx-auto mb-6">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* Create/Edit Blog */}
      <div className="max-w-4xl mx-auto mb-8 bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">
          {editId ? "Edit Blog" : "Create Blog"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border p-2 rounded-lg"
            required
          />
          <textarea
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full border p-2 rounded-lg"
            rows={4}
            required
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
          >
            {editId ? "Update Blog" : "Create Blog"}
          </button>

          {editId && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setTitle("");
                setContent("");
              }}
              className="ml-2 bg-gray-400 text-white px-3 py-2 rounded hover:bg-gray-500"
            >
              Cancel
            </button>
          )}
        </form>
      </div>

      {/* Blog List */}
      <div className="max-w-4xl mx-auto space-y-4">
        {blogs.map((blog) => (
          <BlogCard
            key={blog.id}
            blog={blog}
            isAdmin = {true}
            expanded={expandedBlogs.includes(blog.id)}
            onToggleExpand={toggleReadMore}
            onEdit={() => handleEdit(blog)}
            onDelete={() => handleDelete(blog.id)}
          />
        ))}
      </div>
    </div>
  );
}
