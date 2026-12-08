import AboutSection from "./AboutSection";
import WorkSection from "./WorkSection";
import ResumeSection from "./ResumeSection";
import CertificationsSection from "./CertificationsSection";
import ContactSection from "./ContactSection";

/**
 * DAFTAR SECTION HALAMAN UTAMA — urutan di sini = urutan dari atas ke bawah.
 * Navbar, penomoran (01, 02, ...), scroll, dan highlight menu aktif dibuat otomatis dari array ini.
 *
 * Cara menambah section baru (mis. Experience / Education):
 *   1. Buat komponennya di src/sections (boleh pakai components/Timeline.jsx).
 *   2. Import di atas, lalu tambahkan satu baris di array:
 *        { id: "experience", label: "Experience", Component: ExperienceSection },
 *   - id    : dipakai di URL (/#experience), harus unik.
 *   - label : teks di navbar dan di judul kecil section.
 */
export const sections = [
  { id: "about", label: "About", Component: AboutSection },
  { id: "work", label: "Selected Work", Component: WorkSection },
  { id: "resume", label: "Resume", Component: ResumeSection },
  { id: "certifications", label: "Certifications", Component: CertificationsSection },
  { id: "contact", label: "Contact", Component: ContactSection },
];
