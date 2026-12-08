import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { sections } from "../sections";
import useActiveSection from "../hooks/useActiveSection";

const menuItems = sections.filter((s) => s.label);
const sectionIds = sections.map((s) => s.id);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const activeId = useActiveSection(sectionIds, isHome);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full h-16 flex items-center justify-center px-4 transition-all duration-300 z-50
      ${isScrolled ? "bg-white" : "bg-transparent"}`}
    >
      <ul
        className={`flex gap-4 sm:gap-8 overflow-x-auto ${
          isScrolled ? "text-galaxyText" : "text-white"
        } text-base sm:text-lg font-medium`}
      >
        {menuItems.map(({ id, label }) => (
          <li key={id} className="relative group">
            <Link to={{ pathname: "/", hash: `#${id}` }} className="font-semibold">
              {label}
              <span
                className={`absolute left-0 -bottom-1 h-0.5 bg-galaxyText transition-all duration-300 group-hover:w-full ${
                  isHome && activeId === id ? "w-full" : "w-0"
                }`}
              />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
