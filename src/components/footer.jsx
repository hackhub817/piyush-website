import { personalData } from "@/utils/data/personal-data";

function Footer() {
  return (
    <footer className="relative border-t border-zinc-200 bg-white text-zinc-700">
      <div className="mx-auto px-4 sm:px-6 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] py-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-zinc-600">
            &copy; {new Date().getFullYear()}{" "}
            <a
              target="_blank"
              rel="noreferrer"
              href={personalData.linkedIn}
              className="text-emerald-700 font-semibold hover:underline no-underline"
            >
              {personalData.name}
            </a>
            . Engineered with React &amp; Tailwind CSS.
          </p>

          <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-600">
            <a href="/#about" className="hover:text-emerald-700 transition-colors no-underline">
              About
            </a>
            <a href="/#experience" className="hover:text-emerald-700 transition-colors no-underline">
              Experience
            </a>
            <a href="/#skills" className="hover:text-emerald-700 transition-colors no-underline">
              Skills
            </a>
            <a href="/#projects" className="hover:text-emerald-700 transition-colors no-underline">
              Projects
            </a>
            <a href="/#contact" className="hover:text-emerald-700 transition-colors no-underline">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
