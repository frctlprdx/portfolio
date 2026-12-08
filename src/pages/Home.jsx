import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Section from "../components/Section";
import { sections } from "../sections";

const Home = () => {
  const { hash } = useLocation();

  // Scroll ke section saat URL berisi hash (/#portfolio), termasuk dari halaman lain.
  useEffect(() => {
    if (!hash) return;
    document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
  }, [hash]);

  return (
    <>
      {sections.map(({ id, Component }) => (
        <Section key={id} id={id}>
          <Component />
        </Section>
      ))}
    </>
  );
};

export default Home;
