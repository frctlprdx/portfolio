// Lebar konten standar; semua section memakai ini agar margin konsisten.
const Container = ({ children, className = "" }) => (
  <div className={`mx-auto w-full max-w-[1200px] px-5 md:px-10 ${className}`}>{children}</div>
);

export default Container;
