import { motion } from "framer-motion";

// Pembungkus standar tiap section: menyediakan id (untuk navbar) dan animasi geser masuk saat di-scroll.
const Section = ({ id, children, className = "" }) => (
  <section id={id} className={`relative z-10 w-full min-h-screen text-white ${className}`}>
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  </section>
);

export default Section;
