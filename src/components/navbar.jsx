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
      <div className="flex items-center justify-between py-5 px-4">
        <div className="flex flex-shrink-0 items-center">
          <a href="/" className="text-[#16f2b3] text-xl sm:text-2xl font-bold tracking-tight">
            PIYUSH GUPTA
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          className="md:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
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
                <div className="text-xs sm:text-sm text-white transition-colors duration-300 hover:text-pink-500">
                  {item.label}
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <ul className="md:hidden flex flex-col gap-1 px-4 pb-4 pt-2 mx-4 mb-4 rounded-2xl bg-[#0d1224]/95 border border-white/10 backdrop-blur-xl shadow-2xl">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-2.5 rounded-xl text-sm font-medium text-gray-200 hover:text-pink-400 hover:bg-white/5 transition-colors no-underline"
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
