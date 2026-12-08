import { useState } from "react";
import { Menu, X } from "lucide-react";
import portfolio from "../Images/portfolio.jpg"


function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full border-b border-black shadow-md bg-black sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">

        {/* Logo */}
        <div className="text-2xl font-bold tracking-wide">
          <img
                      src={portfolio}
                      className="w-1/4 h-1/4 p-2 m-2 hover:scale-110 transition cursor-pointer"
                    />
          {/* <span className="text-blue-200">Sundar</span> <span className="text-blue-200">Portfolio</span> */}
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8">
          <li className="font-semibold text-cyan-300 hover:text-cyan-200 cursor-pointer"><a href='#home'>Home</a></li>
          <li className="font-semibold text-cyan-400 hover:text-cyan-200 cursor-pointer"><a href='#about'>About</a></li>
          <li className="font-semibold text-cyan-400 hover:text-cyan-200 cursor-pointer"><a href='#skills'>Skills</a></li>
          <li className="font-semibold text-cyan-400 hover:text-cyan-200 cursor-pointer"><a href='#experience'>Experience</a></li>
          
          {/* <li className="font-semibold text-cyan-400 hover:text-cyan-200 cursor-pointer">Projects</li> */}
          <li className="font-semibold text-cyan-400 hover:text-cyan-200 cursor-pointer"><a href='#contact'>Contact</a></li>
        </ul>

        {/* Mobile Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <ul className="flex flex-col items-center gap-6 py-6">
            <li className="font-semibold text-blue-600">Home</li>
            <li className="font-semibold">About</li>
            <li className="font-semibold">Experience</li>
            <li className="font-semibold">Projects</li>
            <li className="font-semibold">Contact</li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default Navbar;