import cv from "../assets/pdf/CV.pdf";

const PrintCV = () => {
  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-start text-white px-4 pt-24 pb-16">
      {/* Konten PDF Bersih */}
      <div className="relative w-full max-w-5xl min-h-screen bg-transparent">
        <iframe
          src={cv}
          title="CV Ivan"
          className="w-full min-h-screen"
          style={{
            border: "none",
            backgroundColor: "white"
          }}
        ></iframe>
      </div>

      {/* Tombol Download */}
      <a
        href={cv}
        download="CV_Ivan_Putra_Pratama.pdf"
        className="relative mt-6 inline-block px-6 py-2 bg-violet-400 text-black rounded-full font-semibold hover:bg-violet-800 hover:text-white transition"
      >
        Download CV
      </a>
    </div>
  );
};

export default PrintCV;
