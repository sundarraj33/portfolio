
import Education_img from "../Images/education.jpg";

function Educations() {
  return (
    <section
      id="education"
      className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-black border-t border-white/5"
    >

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="mb-8 sm:mb-10">

          <div className="flex items-center gap-3 sm:gap-4">

            <h2 className="text-2xl sm:text-3xl font-bold text-white whitespace-nowrap">
              06. Education
            </h2>

            <div className="h-px bg-cyan-500/30 flex-1 max-w-xs" />

          </div>

          <p className="text-gray-400 text-sm sm:text-base mt-3">
            Academic Background & Qualifications
          </p>

        </div>

        {/* Education Card */}
        <div className="bg-[#151515] border border-white/5 rounded-2xl overflow-hidden hover:border-cyan-500/30 transition-all duration-300 shadow-lg">

          {/* Header */}
          <div className="bg-gradient-to-r from-blue-950 to-[#151515] p-5 sm:p-7 lg:p-8 border-b border-cyan-500/20">

            <div className="flex items-start gap-4">

              <div className="bg-cyan-500/10 p-3 rounded-xl shrink-0">

                <img
                  src={Education_img}
                  alt="Education"
                  className="w-7 h-7 sm:w-9 sm:h-9 object-contain"
                />

              </div>

              <div className="min-w-0">

                <p className="text-cyan-400 text-xs sm:text-sm font-semibold tracking-wider mb-2">
                  QUALIFICATION
                </p>

                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-snug">
                  Bachelor of Science in Computer Science
                </h3>

              </div>

            </div>

          </div>

          {/* Body */}
          <div className="p-5 sm:p-7 lg:p-8">

            {/* Information Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">

              {/* Institution */}
              <div className="bg-black/50 border border-white/5 rounded-xl p-4 sm:p-5">

                <div className="flex items-center gap-3 mb-3">

                  <div className="w-9 h-9 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-400 shrink-0">
                    <i className="fa-solid fa-building-columns"></i>
                  </div>

                  <p className="text-sm text-gray-400 font-medium">
                    Institution
                  </p>

                </div>

                <h4 className="text-white text-base sm:text-lg font-bold">
                  Rajapalayam Rajus College
                </h4>

                <p className="text-cyan-400 text-sm sm:text-base mt-2">
                  Madurai Kamaraj University
                </p>

              </div>

              {/* Duration */}
              <div className="bg-black/50 border border-white/5 rounded-xl p-4 sm:p-5">

                <div className="flex items-center gap-3 mb-3">

                  <div className="w-9 h-9 bg-purple-500/10 rounded-lg flex items-center justify-center text-purple-400 shrink-0">
                    <i className="fa-regular fa-calendar"></i>
                  </div>

                  <p className="text-sm text-gray-400 font-medium">
                    Duration
                  </p>

                </div>

                <h4 className="text-white text-base sm:text-lg font-bold">
                  Jun 2018 - Apr 2021
                </h4>

                <span className="inline-flex items-center gap-2 mt-3 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs sm:text-sm font-semibold">

                  <i className="fa-solid fa-circle-check"></i>
                  Completed

                </span>

              </div>

            </div>

            {/* Extra Information */}
            <div className="mt-6 sm:mt-8">

              <h4 className="text-white text-base sm:text-lg font-semibold mb-4">
                Key Highlights
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">

                <div className="flex items-center gap-3 bg-cyan-500/5 border border-cyan-500/10 p-4 rounded-xl">

                  <div className="text-cyan-400 text-xl shrink-0">
                    <i className="fa-solid fa-graduation-cap"></i>
                  </div>

                  <p className="text-gray-300 text-sm sm:text-base">
                    Computer Science Graduate
                  </p>

                </div>

                <div className="flex items-center gap-3 bg-purple-500/5 border border-purple-500/10 p-4 rounded-xl">

                  <div className="text-purple-400 text-xl shrink-0">
                    <i className="fa-solid fa-book-open"></i>
                  </div>

                  <p className="text-gray-300 text-sm sm:text-base">
                    Strong Foundation in Programming
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Educations;
