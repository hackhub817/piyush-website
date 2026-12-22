// @flow strict
import { useState } from "react";
import { IoClose, IoMenu } from "react-icons/io5";

const NAV_LINKS = [
  { label: "ABOUT", href: "/#about" },
  { label: "EXPERIENCE", href: "/#experience" },
  { label: "SKILLS", href: "/#skills" },
  { label: "PROJECTS", href: "/#projects" },
  { label: "EDUCATION", href: "/#education" },
  { label: "CONTACT", href: "/#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-transparent relative z-50">
      <div className="flex items-center justify-between py-4 sm:py-5 px-4 sm:px-6">
        <div className="flex flex-shrink-0 items-center">
          <a
            href="/"
            className="font-display text-zinc-950 text-lg sm:text-2xl font-extrabold tracking-tight no-underline"
          >
            PIYUSH <span className="text-emerald-700">GUPTA</span>
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          className="md:hidden p-2 rounded-lg text-zinc-700 hover:text-zinc-950 hover:bg-zinc-200/70 transition-colors"
        >
          {menuOpen ? <IoClose size={26} /> : <IoMenu size={26} />}
        </button>

        {/* Desktop links */}
        <ul className="hidden md:flex md:flex-row md:items-center md:space-x-1">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                className="block px-4 py-2 no-underline outline-none hover:no-underline"
                href={item.href}
              >
                <div className="text-xs sm:text-sm font-medium text-zinc-700 transition-colors duration-200 hover:text-emerald-700">
                  {item.label}
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <ul className="md:hidden flex flex-col gap-1 px-4 pb-4 pt-2 mx-4 mb-4 rounded-2xl bg-white/95 border border-zinc-200 backdrop-blur-xl shadow-xl">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-700 hover:text-emerald-700 hover:bg-emerald-50/70 transition-colors no-underline"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
