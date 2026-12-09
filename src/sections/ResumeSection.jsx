import { useState } from "react";
import cvIos from "../assets/pdf/CV_ios.pdf";
import cvMl from "../assets/pdf/CV_ml.pdf";

// Untuk menambah pilihan CV: taruh PDF di src/assets/pdf lalu tambahkan satu objek di sini.
const cvs = [
  { id: "ios", label: "iOS", file: cvIos, downloadName: "CV_Ivan_Putra_Pratama_iOS.pdf" },
  { id: "ml", label: "Machine Learning", file: cvMl, downloadName: "CV_Ivan_Putra_Pratama_ML.pdf" },
];

const ResumeSection = () => {
  const [activeId, setActiveId] = useState(cvs[0].id);
  const active = cvs.find((cv) => cv.id === activeId);

  return (
    <>
      <h2 className="font-display text-[clamp(3rem,10vw,8rem)] leading-[0.95] tracking-tight">Resume</h2>

      <div className="mt-12 grid gap-8 md:grid-cols-12">
        <ul className="self-start border-b border-line md:col-span-4">
          {cvs.map((cv) => {
            const isActive = cv.id === activeId;
            return (
              <li key={cv.id} className="relative flex items-center justify-between gap-4 border-t border-line py-5">
                <span
                  aria-hidden="true"
                  className={`absolute -left-3 top-1/2 h-6 w-[2px] -translate-y-1/2 bg-accent transition-opacity ${isActive ? "opacity-100" : "opacity-0"
                    }`}
                />
                <button
                  type="button"
                  aria-pressed={isActive}
                  aria-controls="cv-preview"
                  onClick={() => setActiveId(cv.id)}
                  className={`text-left font-display text-3xl leading-tight transition-colors duration-300 md:text-4xl ${isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                >
                  {cv.label}
                </button>
                <a
                  href={cv.file}
                  download={cv.downloadName}
                  aria-label={`Download ${cv.label}`}
                  className="link-line shrink-0 font-mono text-sm"
                >
                  Download ↓
                </a>
              </li>
            );
          })}
        </ul>

        <div id="cv-preview" className="md:col-span-8">
          <iframe
            key={active.id}
            src={active.file}
            title={active.label}
            className="h-[80vh] min-h-[520px] w-full rounded border border-line bg-white"
          />
          <p className="label mt-3 md:hidden">
            Tidak tampil? Gunakan tombol Download di atas.
          </p>
        </div>
      </div>
    </>
  );
};

export default ResumeSection;
