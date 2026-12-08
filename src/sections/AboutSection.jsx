import { motion } from "framer-motion";
import { FaReact, FaPython, FaGithubAlt, FaNodeJs, FaLaravel, FaSwift, FaDatabase } from "react-icons/fa";
import { TbBrandVscode } from "react-icons/tb";
import { SiXcode, SiPostman, SiFlutter } from "react-icons/si";
import { RiFirebaseLine } from "react-icons/ri";
import { profile, contact } from "../data/profile";

const toolIcons = {
  React: FaReact,
  Python: FaPython,
  Github: FaGithubAlt,
  "Node.js": FaNodeJs,
  Laravel: FaLaravel,
  Swift: FaSwift,
  MySQL: FaDatabase,
  VSCode: TbBrandVscode,
  XCode: SiXcode,
  Firebase: RiFirebaseLine,
  Postman: SiPostman,
  Flutter: SiFlutter,
};

// Gabungan Home + About Me: pembuka ala majalah, lalu biografi, skill, dan tools.
const AboutSection = () => (
  <>
    {/* Pembuka */}
    <h1 className="font-display text-[clamp(3.25rem,13vw,11rem)] leading-[0.9] tracking-tight">{profile.greeting}</h1>

    <div className="mt-10 md:ml-[25%] md:mt-16">
      <p className="font-display text-3xl italic md:text-5xl">
        I&apos;m <span className="not-italic">{profile.name}</span>
      </p>
      <ul className="label mt-6 flex flex-wrap gap-x-3 gap-y-1">
        {profile.roles.map((role, i) => (
          <li key={role} className="flex gap-3">
            {i > 0 && <span aria-hidden="true">/</span>}
            {role}
          </li>
        ))}
      </ul>
      <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
        {contact.socials.map((s) => (
          <li key={s.label}>
            <a
              href={s.href}
              className="link-line"
              {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {s.label} ↗
            </a>
          </li>
        ))}
      </ul>
    </div>

    {/* Biografi */}
    <div className="mt-24 grid gap-6 border-t border-line pt-6 md:mt-40 md:grid-cols-12 md:gap-8">
      <h2 className="label md:col-span-3">
        {profile.kicker}
        <br />
        {profile.aboutTitle}
      </h2>
      <p className="font-display text-2xl leading-snug md:col-span-8 md:text-4xl">{profile.about}</p>
    </div>
  </>
);

export default AboutSection;
