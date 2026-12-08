import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Menampilkan `children` yang terbuka ke bawah saat tombol diklik.
const ReadMore = ({ children }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="more"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
      <div className="border-t border-line py-4">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="label link-line text-ink"
        >
          {open ? "− Show Less" : "+ Read More"}
        </button>
      </div>
    </>
  );
};

export default ReadMore;
