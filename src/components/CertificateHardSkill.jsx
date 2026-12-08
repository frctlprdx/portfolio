import ReadMore from "./ReadMore";
import HardSkill1 from "./Hardskill1";
import HardSkill2 from "./Hardskill2";
import HardSkill3 from "./Hardskill3";
import HardSkill4 from "./Hardskill4";
import HardSkill5 from "./Hardskill5";

const CertificateHardSkill = () => {
  return (
    <div className="relative w-full min-h-screen overflow-hidden text-white">
  {/* Konten utama */}
  <div className="relative max-w-6xl mx-auto flex flex-col items-center gap-6 pt-20">
    <h1 className="text-2xl font-bold text-center">Certification Of Competence</h1>

    {/* Semua HardSkill dalam w-full */}
    <div className="w-full space-y-4">
      <HardSkill1 />
      <HardSkill2 />
      <HardSkill3 />
    </div>

    <ReadMore>
      <HardSkill4 />
      <HardSkill5 />
    </ReadMore>
  </div>
</div>

  );
};

export default CertificateHardSkill;
