import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import SmoothScroll from "./components/SmoothScroll";
import Home from "./pages/Home";
import ProjectDetail from "./pages/ProjectDetail";

// Alamat lama dialihkan ke section yang sesuai di halaman utama.
const legacyRedirects = {
  "/portfolio": "work",
  "/cv": "resume",
  "/certification": "certifications",
};

function App() {
  return (
    // reducedMotion="user": animasi gerak otomatis dinonaktifkan jika pengguna memintanya.
    <MotionConfig reducedMotion="user">
      <Router>
        <SmoothScroll />
        <Navbar />
        <main className="w-full max-w-full overflow-x-hidden pt-14">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work/:slug" element={<ProjectDetail />} />
            {Object.entries(legacyRedirects).map(([path, id]) => (
              <Route key={path} path={path} element={<Navigate to={{ pathname: "/", hash: `#${id}` }} replace />} />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </Router>
    </MotionConfig>
  );
}

export default App;
