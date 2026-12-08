import ReadMore from "./ReadMore";
import Organization1 from "./Organization1";
import Organization2 from "./Organization2";
import Organization3 from "./Organization3";
import Organization4 from "./Organization4";

const CertificateOrganization = () => {
  return (
    <div className="relative w-full min-h-screen overflow-hidden text-white">
      {/* Konten utama */}
      <div className="relative w-full max-w-6xl mx-auto flex flex-col items-center gap-6 pt-10">
        <h1 className="text-2xl font-bold text-center">Organization Certification</h1>

        {/* Semua organisasi dalam w-full */}
        <div className="w-full space-y-4">
          <Organization1 />
          <Organization2 />
          <Organization3 />
        </div>

        <ReadMore>
          <Organization4 />
        </ReadMore>
      </div>
    </div>
  );
};

export default CertificateOrganization;
