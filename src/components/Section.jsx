import { motion } from "framer-motion";
import Container from "./Container";

// Pembungkus standar tiap section: garis pembuka, penomoran otomatis, dan animasi masuk halus.
const Section = ({ id, index, title, children }) => (
  <section id={id} className="scroll-mt-14 border-t border-line first:border-t-0">
    <Container>
      <p className="label flex justify-between py-4">
        <span>{String(index + 1).padStart(2, "0")}</span>
        <span>{title}</span>
      </p>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="pb-20 pt-6 md:pb-32 md:pt-12"
      >
        {children}
      </motion.div>
    </Container>
  </section>
);

export default Section;
