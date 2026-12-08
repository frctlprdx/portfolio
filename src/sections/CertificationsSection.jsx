import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { certificationGroups } from "../data/certifications";
import ReadMore from "../components/ReadMore";

const pad = (n) => String(n).padStart(2, "0");

const Row = ({ item, number }) => (
  <article className="grid gap-5 border-t border-line py-6 sm:grid-cols-[1fr_180px] sm:gap-8 md:py-8">
    <div className="min-w-0">
      <p className="label">{number}</p>
      <h4 className="mt-2 text-xl font-medium leading-snug md:text-2xl">{item.title}</h4>
      <p className="mt-3 max-w-2xl leading-relaxed text-ink/90">{item.description}</p>
    </div>
    <img
      src={item.image}
      alt={`Certificate: ${item.title}`}
      loading="lazy"
      decoding="async"
      className="aspect-[4/3] w-full rounded border border-line object-cover"
    />
  </article>
);

// Daftar kategori di kiri (indeks), arsip sertifikat di kanan.
const CertificationsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const group = certificationGroups[activeIndex];

  return (
    <>
      <h2 className="font-display text-[clamp(3rem,10vw,8rem)] leading-[0.95] tracking-tight">Certifications</h2>

      <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12 md:gap-8">
        <ul className="md:col-span-4">
          {certificationGroups.map((g, i) => {
            const isActive = i === activeIndex;
            return (
              <li key={g.title} className="border-t border-line last:border-b">
                <button
                  type="button"
                  aria-pressed={isActive}
                  aria-controls="cert-panel"
                  onClick={() => setActiveIndex(i)}
                  className="group relative flex w-full items-baseline justify-between gap-4 py-5 text-left"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-3 top-1/2 h-6 w-[2px] -translate-y-1/2 bg-accent transition-opacity ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <span
                    className={`font-display text-3xl leading-tight transition-colors duration-300 md:text-4xl ${
                      isActive ? "text-ink" : "text-muted group-hover:text-ink"
                    }`}
                  >
                    {g.title}
                  </span>
                  <span className="label shrink-0">{pad(g.items.length)}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div id="cert-panel" className="min-w-0 md:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={group.title}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="border-b border-line"
            >
              {group.items.slice(0, group.visible).map((item, i) => (
                <Row key={item.title} item={item} number={pad(i + 1)} />
              ))}
              {group.items.length > group.visible && (
                <ReadMore>
                  {group.items.slice(group.visible).map((item, i) => (
                    <Row key={item.title} item={item} number={pad(group.visible + i + 1)} />
                  ))}
                </ReadMore>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </>
  );
};

export default CertificationsSection;
