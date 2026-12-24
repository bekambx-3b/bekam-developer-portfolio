
import { useState } from "react";
import brandImage from "../../assets/brandImage/brandImage.jpg";
import {
  Sun,
  Moon,
  Menu,
  X,
} from "lucide-react";

function NavBar({ isDark, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
     { name: "Projects", href: "#projects" },
    { name: "Contacts", href: "#contacts" },
    
  ];

  return (
    <nav className="
      sticky top-0 z-50 w-full
      bg-slate-800 px-4 py-3
      font-serif text-white
      shadow-md backdrop-blur-md
    ">

      {/* Main Navbar */}
      <div className="flex items-center justify-between">

        {/* Branding */}
        <div className="flex items-center gap-2">
          <img
            src={brandImage}
            className="h-10 w-10 rounded-full object-cover"
            alt="Bekam brand"
          />

          <p className="text-lg font-semibold text-yellow-500">
            Dev Bekam B.
          </p>
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="transition-colors hover:text-yellow-400"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2">

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="rounded-lg p-2 transition hover:bg-slate-700"
            aria-label="Toggle theme"
          >
            {isDark ? (
              <Sun className="text-yellow-400" size={23} />
            ) : (
              <Moon className="text-yellow-400" size={23} />
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 transition hover:bg-slate-700 md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X size={26} />
            ) : (
              <Menu size={26} />
            )}
          </button>

        </div>

      </div>

      {/* Mobile Navigation Menu */}
      {menuOpen && (
        <div className="
          mt-4 flex flex-col gap-3
          border-t border-slate-600
          py-4 md:hidden
        ">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="
                rounded-lg px-4 py-2
                transition-colors
                hover:bg-slate-700
                hover:text-yellow-400
              "
            >
              {link.name}
            </a>
          ))}
        </div>
      )}

    </nav>
  );
}

export default NavBar;
