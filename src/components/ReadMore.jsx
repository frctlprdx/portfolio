import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Menampilkan `children` (item tambahan) yang terbuka ke bawah saat tombol diklik.
const ReadMore = ({ children }) => {
  const [open, setOpen] = useState(false);

  // Wrapper -mt-2 + tombol mt-2: jarak antar kartu (gap-4) tetap sama sebelum dan sesudah dibuka,
  // meski induknya memakai gap-6.
  return (
    <div className="w-full flex flex-col items-center -mt-2">
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="more"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="w-full overflow-hidden"
          >
            <div className="flex flex-col items-center gap-4 pb-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="text-violet-400 bg-transparent py-2 px-6 rounded-md relative text-lg font-semibold overflow-hidden group transition-all duration-300 focus:outline-none hover:text-violet-400 mt-2"
      >
        {open ? "Show Less" : "Read More"}
        <span className="absolute left-0 bottom-0 w-full h-0.5 bg-violet-400 opacity-0 group-hover:opacity-100 animate-lexus-sign" />
      </button>
    </div>
  );
};

export default ReadMore;
