
function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 py-6 sm:py-8 px-4 sm:px-6">

      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-center">

        <p className="text-gray-500 text-xs sm:text-sm">
          © 2026 Sundarraj. All Rights Reserved.
        </p>

        <span className="hidden sm:block text-gray-700">
          |
        </span>

        <p className="text-gray-500 text-xs sm:text-sm">
          Built with
          <span className="text-cyan-400 font-semibold mx-1">
            React
          </span>
          &
          <span className="text-cyan-400 font-semibold mx-1">
            Tailwind CSS
          </span>
        </p>

      </div>

    </footer>
  );
}

export default Footer;
