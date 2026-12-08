import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Background from "./components/Background";
import Home from "./pages/Home";

// Halaman lama dialihkan ke section yang sesuai di halaman utama.
const legacyRedirects = {
  "/portfolio": "portfolio",
  "/cv": "cv",
  "/certification": "certification",
};

function App() {
  return (
    <Router>
      <Background />
      <div className="relative w-full max-w-full min-h-screen overflow-x-hidden">
      <Navbar />
      <main className="relative z-10 w-full min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          {Object.entries(legacyRedirects).map(([path, id]) => (
            <Route key={path} path={path} element={<Navigate to={{ pathname: "/", hash: `#${id}` }} replace />} />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      </div>
    </Router>
  );
}

export default App;
