import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-1 flex justify-center">
        <div className="w-full max-w-6xl px-6">
          <Outlet />
        </div>
      </main>

      <Footer/>
    </div>
  );
}