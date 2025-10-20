import { useEffect, useState } from "react";
import api from "../../api/axios";

import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import BlogCard from "../../components/BlogCard";


interface Blog {
  id: number;
  title: string;
  content: string;
  author: {
    name: string;
    email: string;
  };
}

export default function UserHome() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  const [expandedBlogs, setExpandedBlogs] = useState<number[]>([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        console.log("📡 API called: /blogs");
        const res = await api.get("/blogs");
        setBlogs(res.data);
      } catch (err) {
        console.error("Failed to load blogs:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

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

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-600 text-lg">Loading blogs...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-end mb-4">
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
          >
            Logout
          </button>
        </div>
        <h1 className="text-3xl font-bold text-center mb-8">📚 Blog List</h1>

        {blogs.length === 0 ? (
          <p className="text-center text-gray-500">No blogs available.</p>
        ) : (
          <div className="space-y-6">
            {blogs.map((blog) => (
                <BlogCard
                    key={blog.id}
                    blog={blog}
                    isAdmin = {false}
                    expanded={expandedBlogs.includes(blog.id)}
                    onToggleExpand={toggleReadMore}
                />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
