import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { projects, slugify } from "../data/projects";
import ReadMore from "../components/ReadMore";

const categories = Object.keys(projects);
const VISIBLE = 3; // proyek yang langsung tampil per kategori; sisanya lewat Read More
const pad = (n) => String(n).padStart(2, "0");

const Project = ({ project, number, category, flip }) => {
  const hasDetails = Boolean(project.details?.length || project.tech?.length);

  return (
    <article className="grid gap-6 border-t border-line py-10 md:grid-cols-12 md:gap-8 md:py-16">
      <div
        className={`group overflow-hidden rounded border border-line bg-line/40 md:col-span-7 ${
          flip ? "md:col-start-6 md:order-2" : ""
        }`}
      >
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>

      <div className={`flex min-w-0 flex-col md:col-span-4 ${flip ? "md:col-start-1 md:order-1" : "md:col-start-9"}`}>
        <p className="label">
          {number} — {category}
        </p>
        <h3 className="mt-4 font-display text-4xl leading-none md:text-5xl">{project.title}</h3>
        <p className="mt-5 leading-relaxed text-ink/90">{project.description}</p>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm md:mt-auto md:pt-8">
          {hasDetails && (
            <li>
              <Link to={`/work/${slugify(project.title)}`} className="link-line">
                View Details →
              </Link>
            </li>
          )}
          {project.buttons.map((button) => (
            <li key={button.text}>
              <a href={button.link.trim()} target="_blank" rel="noopener noreferrer" className="link-line">
                {button.text} ↗
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
};

// Tiga kartu kategori; klik untuk menampilkan proyek di kategori itu saja.
const WorkSection = () => {
  const [active, setActive] = useState(() => {
    const saved = sessionStorage.getItem("work-category");
    return categories.includes(saved) ? saved : categories[0];
  });
  const selectCategory = (category) => {
    setActive(category);
    sessionStorage.setItem("work-category", category);
  };

  return (
    <>
      <h2 className="font-display text-[clamp(3rem,10vw,8rem)] leading-[0.95] tracking-tight">Selected Work</h2>

      <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3">
        {categories.map((category, i) => {
          const isActive = category === active;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              aria-controls="work-panel"
              onClick={() => selectCategory(category)}
              className={`flex min-h-[140px] flex-col justify-between rounded border p-5 text-left transition-colors duration-300 md:min-h-[220px] md:p-6 ${
                isActive ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"
              }`}
            >
              <span className="label flex w-full justify-between !text-current opacity-70">
                <span>{pad(i + 1)}</span>
                <span>{pad(projects[category].length)}</span>
              </span>
              <span className="flex items-end justify-between gap-4">
                <span className="font-display text-4xl leading-none md:text-5xl">{category}</span>
                <span aria-hidden="true" className="font-mono text-lg">
                  {isActive ? "↓" : "+"}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div id="work-panel" className="mt-10 md:mt-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="border-b border-line"
          >
            {projects[active].slice(0, VISIBLE).map((project, i) => (
              <Project key={project.title} project={project} number={pad(i + 1)} category={active} flip={i % 2 === 1} />
            ))}
            {projects[active].length > VISIBLE && (
              <ReadMore>
                {projects[active].slice(VISIBLE).map((project, i) => (
                  <Project
                    key={project.title}
                    project={project}
                    number={pad(VISIBLE + i + 1)}
                    category={active}
                    flip={(VISIBLE + i) % 2 === 1}
                  />
                ))}
              </ReadMore>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
};

export default WorkSection;
