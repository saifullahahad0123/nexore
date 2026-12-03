import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import ProtectedAdmin from "./components/ProtectedAdmin";

import Login from "./pages/Login";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Internships from "./pages/Internships";
import Apply from "./pages/Apply";
import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Certificate from "./pages/Certificate";
import Contact from "./pages/Contact";
import InternshipWorkspace from "./pages/InternshipWorkspace";
import AdminTasks from "./pages/AdminTasks";
import AdminUploadCertificate from "./pages/AdminUploadCertificate";
import AdminLogin from "./pages/AdminLogin";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/internships" element={<Internships />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="/certificate" element={<Certificate />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />

        {/* Student Pages */}
        <Route
          path="/student-dashboard"
          element={<StudentDashboard />}
        />

        <Route
          path="/internship-workspace"
          element={<InternshipWorkspace />}
        />

        {/* Admin Login */}
        <Route
          path="/admin-login"
          element={<AdminLogin />}
        />

        {/* Protected Admin Pages */}
        <Route
          path="/admin"
          element={
            <ProtectedAdmin>
              <AdminDashboard />
            </ProtectedAdmin>
          }
        />

        <Route
          path="/admin/tasks"
          element={
            <ProtectedAdmin>
              <AdminTasks />
            </ProtectedAdmin>
          }
        />

        <Route
          path="/admin/upload-certificate"
          element={
            <ProtectedAdmin>
              <AdminUploadCertificate />
            </ProtectedAdmin>
          }
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App;