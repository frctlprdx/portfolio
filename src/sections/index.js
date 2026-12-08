import Hero from "../components/Hero";
import About from "../components/About";
import PrintCV from "../components/PrintCV";
import Footer from "../components/Footer";
import PortfolioSection from "./PortfolioSection";
import CertificationSection from "./CertificationSection";

/**
 * DAFTAR SECTION HALAMAN UTAMA — urutan di sini = urutan dari atas ke bawah.
 * Navbar, scroll, dan highlight menu aktif semuanya dibuat otomatis dari array ini.
 *
 * Cara menambah section baru (mis. Pengalaman Kerja / Pendidikan):
 *   1. Buat komponennya (contoh: pakai components/Timeline.jsx).
 *   2. Import di atas, lalu tambahkan satu baris di array:
 *        { id: "experience", label: "Experience", Component: Experience },
 *   - id    : dipakai untuk URL (/#experience), harus unik.
 *   - label : teks di navbar. Isi `label: null` kalau tidak mau tampil di navbar.
 */
export const sections = [
  { id: "home", label: "Home", Component: Hero },
  { id: "about", label: "About", Component: About },
  { id: "portfolio", label: "Portfolio", Component: PortfolioSection },
  { id: "cv", label: "CV", Component: PrintCV },
  { id: "certification", label: "Certification", Component: CertificationSection },
  { id: "contact", label: "Contact", Component: Footer },
];
