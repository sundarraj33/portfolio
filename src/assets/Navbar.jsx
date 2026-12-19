
import { useState } from "react";
import { Menu, X } from "lucide-react";
import portfolio from "../Images/portfolio.jpg";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className="w-full bg-black border-b border-white/10 shadow-md sticky top-0 z-50">

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex justify-between items-center">

        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="flex items-center shrink-0"
        >
          <img
  src={portfolio}
  alt="Sundar Portfolio Logo"
  className="w-40 h-40 sm:w-40 sm:h-40 md:w-40 md:h-40 object-contain rounded-full hover:scale-110 transition duration-300"
/>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-5 lg:gap-8">

          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="font-semibold text-cyan-400 hover:text-cyan-200 transition-colors duration-300 text-sm lg:text-base"
              >
                {link.name}
              </a>
            </li>
          ))}

        </ul>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden text-cyan-300 hover:text-cyan-100 transition p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen
            ? "max-h-96 opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >

        <div className="bg-[#151515] border-t border-white/10 shadow-lg">

          <ul className="flex flex-col items-center gap-5 py-6">

            {navLinks.map((link) => (
              <li key={link.name} className="w-full text-center">

                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="block py-2 font-semibold text-cyan-400 hover:text-cyan-200 hover:bg-white/5 transition duration-300"
                >
                  {link.name}
                </a>

              </li>
            ))}

          </ul>

        </div>
      </div>

    </header>
  );
}

export default Navbar;
