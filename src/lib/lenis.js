// Menyimpan satu instance Lenis agar bisa dipakai komponen lain (mis. scroll ke section).
let instance = null;
export const setLenis = (lenis) => {
  instance = lenis;
};
export const getLenis = () => instance;
