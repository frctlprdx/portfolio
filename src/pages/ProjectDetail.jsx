import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Container from "../components/Container";
import { findProject } from "../data/projects";
import { getLenis } from "../lib/lenis";

const pad = (n) => String(n).padStart(2, "0");

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = findProject(slug);

  // Halaman baru selalu mulai dari atas.
  useEffect(() => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [slug]);

  if (!project) return <Navigate to="/" replace />;

  const back = (
    <Link to={{ pathname: "/", hash: "#work" }} className="link-line font-mono text-sm">
      ← Selected Work
    </Link>
  );

  return (
    <Container>
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="pb-20 pt-8 md:pb-32"
      >
        <div className="flex items-center justify-between py-4">{back}</div>

        <p className="label mt-8">{project.category}</p>
        <h1 className="mt-4 font-display text-[clamp(3.5rem,13vw,11rem)] leading-[0.9] tracking-tight">
          {project.title}
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed md:text-xl">{project.description}</p>

        <img
          src={project.image}
          alt={project.title}
          decoding="async"
          className="mt-12 aspect-video w-full rounded border border-line object-cover"
        />

        {project.tech?.length > 0 && (
          <div className="mt-12 grid gap-4 border-t border-line pt-6 md:grid-cols-12 md:gap-8">
            <h2 className="label md:col-span-3">Technologies</h2>
            <ul className="flex flex-wrap gap-x-8 gap-y-2 font-mono text-sm md:col-span-8">
              {project.tech.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        )}

        {project.details?.map((d, i) => (
          <section key={d.heading} className="mt-8 grid gap-4 border-t border-line pt-6 md:grid-cols-12 md:gap-8">
            <h2 className="label md:col-span-3">
              {pad(i + 1)} / {d.heading}
            </h2>
            <p className="max-w-2xl leading-relaxed md:col-span-8 md:text-lg">{d.body}</p>
          </section>
        ))}

        {project.buttons.length > 0 && (
          <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 font-mono text-sm">
            {project.buttons.map((button) => (
              <li key={button.text}>
                <a href={button.link.trim()} target="_blank" rel="noopener noreferrer" className="link-line">
                  {button.text} ↗
                </a>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-16 border-t border-line pt-6">{back}</div>
      </motion.article>
    </Container>
  );
};

export default ProjectDetail;
