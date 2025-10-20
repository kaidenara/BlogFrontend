import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";

import MainLayout from "./layouts/MainLayout";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import UserHome from "./pages/user/UserHome";
import AdminDashboard from "./pages/admin/AdminDashboard";
import BlogDetail from "./pages/BlogDetail";

function App() {
  const { user } = useContext(AuthContext);

  return (
    <Router>
      <Routes>
        <Route element={<MainLayout />}>
          <Route
            path="/user"
            element={user?.role === "USER" ? <UserHome /> : <Navigate to="/" />}
          />
          <Route
            path="/admin"
            element={
              user?.role === "ADMIN" ? <AdminDashboard /> : <Navigate to="/" />
            }
          />
          <Route path="/blog/:id" element={<BlogDetail />} />
        </Route>

        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </Router>
  );
}

export default App;
