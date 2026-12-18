
function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 px-4 sm:px-6 py-6 sm:py-8">

      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">

        {/* Copyright */}
        <p className="text-gray-500 text-xs sm:text-sm text-center">
          © 2026 <span className="text-cyan-400 font-semibold">Sundarraj</span>.
          All Rights Reserved.
        </p>

        {/* Built With */}
        <p className="text-gray-500 text-xs sm:text-sm text-center">
          Built with
          <span className="text-cyan-400 font-medium"> React </span>
          &
          <span className="text-cyan-400 font-medium"> Tailwind CSS</span>
        </p>

        {/* Back to Top */}
        <a
          href="#home"
          className="flex items-center gap-2 text-gray-400 text-xs sm:text-sm
          hover:text-cyan-400 transition-colors duration-300"
        >
          Back to Top
          <i className="fa-solid fa-arrow-up text-cyan-400"></i>
        </a>

      </div>

    </footer>
  );
}

export default Footer;
