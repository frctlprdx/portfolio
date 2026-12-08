import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Section from "../components/Section";
import { sections } from "../sections";
import { getLenis } from "../lib/lenis";

const Home = () => {
  const { hash } = useLocation();

  // Scroll ke section saat URL berisi hash (/#work), termasuk dari halaman lain.
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (!el) return;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(el); // jarak navbar diatur lewat scroll-mt di Section
    else el.scrollIntoView();
  }, [hash]);

  return (
    <>
      {sections.map(({ id, label, Component }, index) => (
        <Section key={id} id={id} index={index} title={label}>
          <Component />
        </Section>
      ))}
    </>
  );
};

export default Home;
