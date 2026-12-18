import { useState } from "react";
import { Menu, X } from "lucide-react";
import portfolio from "../Images/portfolio.jpg";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Skills", link: "#skills" },
    { name: "Experience", link: "#experience" },
    { name: "Education", link: "#education" },
    { name: "Contact", link: "#contact" },
  ];

  return (
    <header className="w-full bg-black border-b border-white/10 shadow-md sticky top-0 z-50">

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex justify-between items-center">

        {/* Logo */}
        <a href="#home" onClick={() => setIsOpen(false)}>
          <img
            src={portfolio}
            alt="Portfolio Logo"
            className="w-16 h-16 sm:w-20 sm:h-20 object-contain hover:scale-110 transition duration-300"
          />
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-5 lg:gap-8">
          {navLinks.map((item) => (
            <li key={item.name}>
              <a
                href={item.link}
                className="text-cyan-400 font-semibold text-sm lg:text-base hover:text-cyan-200 transition duration-300"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden text-cyan-400 hover:text-cyan-200 transition"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col items-center gap-5 py-6 bg-[#111] border-t border-white/10">

          {navLinks.map((item) => (
            <li key={item.name}>
              <a
                href={item.link}
                onClick={() => setIsOpen(false)}
                className="block text-cyan-400 font-semibold hover:text-cyan-200 transition duration-300"
              >
                {item.name}
              </a>
            </li>
          ))}

        </ul>
      </div>

    </header>
  );
}

export default Navbar;
