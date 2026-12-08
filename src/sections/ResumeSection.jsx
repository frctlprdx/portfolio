import cvIos from "../assets/pdf/CV_ios.pdf";

const ResumeSection = () => (
  <>
    <h2 className="font-display text-[clamp(3rem,10vw,8rem)] leading-[0.95] tracking-tight">Resume</h2>
    <div className="mt-12 grid gap-8 md:grid-cols-12">
      <div className="md:col-span-3">
        <a
          href={cvIos}
          download="CV_Ivan_Putra_Pratama.pdf"
          className="link-line inline-block font-mono text-sm"
        >
          Download CV ↓
        </a>
      </div>
      <div className="md:col-span-9">
        <iframe
          src={cvIos}
          title="CV Ivan"
          className="h-[80vh] min-h-[520px] w-full rounded border border-line bg-white"
        />
        <p className="label mt-3 md:hidden">
          Tidak tampil? Gunakan tautan <a href={cvIos} className="link-line text-ink">Download CV</a>.
        </p>
      </div>
    </div>
  </>
);

export default ResumeSection;
