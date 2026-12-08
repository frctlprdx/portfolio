import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { sections } from "../sections";
import useActiveSection from "../hooks/useActiveSection";
import Container from "./Container";

const menuItems = sections.map((s, i) => ({ ...s, number: String(i + 1).padStart(2, "0") }));
const sectionIds = sections.map((s) => s.id);

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const activeId = useActiveSection(sectionIds, isHome);

  const item = ({ id, label, number }, extra = "") => (
    <Link
      to={{ pathname: "/", hash: `#${id}` }}
      onClick={() => setOpen(false)}
      data-active={isHome && activeId === id}
      className={`link-line label !text-ink ${extra}`}
    >
      <span className="text-muted">{number}</span> {label}
    </Link>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper">
      <Container className="flex h-14 items-center justify-between">
        <Link to={{ pathname: "/", hash: "#about" }} className="font-display text-xl">
          Ivan Putra Pratama
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-8">
            {menuItems.map((m) => (
              <li key={m.id}>{item(m)}</li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="label !text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </Container>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-line bg-paper md:hidden">
          <Container>
            <ul className="divide-y divide-line">
              {menuItems.map((m) => (
                <li key={m.id} className="py-4">
                  {item(m)}
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
