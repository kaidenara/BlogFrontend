import { Link } from "react-router-dom";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 w-full mt-10">
      <div className="max-w-6xl mx-auto py-10 px-5 grid md:grid-cols-3 gap-6">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">MyBlog</h2>
          <p className="text-sm leading-relaxed">
            A place to share your thoughts and explore inspiring stories from developers around the world.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-blue-400 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/user" className="hover:text-blue-400 transition">
                User Dashboard
              </Link>
            </li>
            <li>
              <Link to="/admin" className="hover:text-blue-400 transition">
                Admin Panel
              </Link>
            </li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Connect</h3>
          <div className="flex gap-4">
            <a href="https://github.com/" target="_blank" className="hover:text-blue-400 transition">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com/" target="_blank" className="hover:text-blue-400 transition">
              <Linkedin size={20} />
            </a>
            <a href="mailto:contact@myblog.com" className="hover:text-blue-400 transition">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-800 text-center py-3 text-sm border-t border-gray-700">
        © {new Date().getFullYear()} MyBlog. All rights reserved.
      </div>
    </footer>
  );
}