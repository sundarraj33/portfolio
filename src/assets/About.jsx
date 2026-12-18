function About() {
  return (
    <>
      <section id="about" className="py-12 sm:py-16 lg:py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Heading */}
          <div className="flex items-center gap-3 sm:gap-4 mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white whitespace-nowrap">
              01. About Me
            </h2>
            <div className="h-px bg-cyan-500/30 flex-1 max-w-xs" />
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">

            {/* Left Card */}
            <div className="bg-dark p-5 sm:p-6 lg:p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all min-w-0">

              <h3 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-cyan-200">
                Turning Ideas Into Reality
              </h3>

              <h4 className="text-sm sm:text-base text-gray-300 mb-4">
                Turning complex problems into elegant solutions.
              </h4>

              <p className="text-gray-300 text-sm sm:text-base leading-7 sm:leading-8">
                I'm Sundar Raj, a Full Stack Developer with 4+ years of
                experience in building scalable web applications using
                React, Laravel, JavaScript, MySQL and REST APIs.
              </p>

              <p className="text-gray-300 text-sm sm:text-base leading-7 sm:leading-8 mt-4">
                I enjoy creating modern user interfaces, solving complex
                problems and delivering high-quality software solutions.
              </p>

              <p className="text-gray-300 text-sm sm:text-base leading-7 sm:leading-8 mt-4">
                Currently, I am exploring Artificial Intelligence and Gen AI
                while expanding my frontend skills with React.
              </p>

              <div className="mt-5 inline-flex flex-wrap items-center gap-2 border border-cyan-500/30 bg-cyan-500/10 px-3 sm:px-4 py-2 rounded-full mb-2 max-w-full">

                <div className="text-red-600 p-1 sm:p-2">
                  <i className="fa-solid fa-arrow-trend-up"></i>
                </div>

                <p className="text-cyan-300 text-sm sm:text-base">
                  Always learning. Always building.
                </p>

              </div>
            </div>

            {/* Right Card */}
            <div className="bg-[#151515] border border-white/5 rounded-xl p-5 sm:p-6 hover:border-cyan-500/30 transition-colors min-w-0">

              <div className="flex items-center gap-3 sm:gap-4 mb-5">

                <div className="h-10 w-10 shrink-0 flex items-center justify-center rounded bg-blue-100 text-blue-600">
                  <i className="fa-solid fa-border-all"></i>
                </div>

                <h3 className="text-xl sm:text-2xl lg:text-3xl text-white font-bold">
                  Quick Information
                </h3>

              </div>

              <div className="space-y-3 sm:space-y-4">

                {/* Experience */}
                <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 border border-gray-800 p-3 sm:p-4 hover:border-cyan-500/40 rounded-lg">

                  <div className="flex items-center gap-3">
                    <i className="fa-regular fa-calendar text-gray-400"></i>
                    <span className="font-semibold text-gray-400 text-sm sm:text-base">
                      Experience
                    </span>
                  </div>

                  <span className="text-blue-600 font-semibold text-sm sm:text-base">
                    4+ Years
                  </span>
                </div>

                {/* Role */}
                <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 border border-gray-800 p-3 sm:p-4 hover:border-cyan-500/40 rounded-lg">

                  <div className="flex items-center gap-3">
                    <i className="fa-solid fa-briefcase text-gray-400"></i>
                    <span className="font-semibold text-gray-400 text-sm sm:text-base">
                      Role
                    </span>
                  </div>

                  <span className="text-pink-600 font-semibold text-sm sm:text-base text-right">
                    PHP / Laravel Developer
                  </span>
                </div>

                {/* Location */}
                <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 border border-gray-800 p-3 sm:p-4 hover:border-cyan-500/40 rounded-lg">

                  <div className="flex items-center gap-3">
                    <i className="fa-solid fa-location-dot text-gray-400"></i>
                    <span className="font-semibold text-gray-400 text-sm sm:text-base">
                      Location
                    </span>
                  </div>

                  <span className="text-blue-600 font-semibold text-sm sm:text-base">
                    Chennai
                  </span>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 border border-gray-800 p-3 sm:p-4 hover:border-cyan-500/40 rounded-lg">

                  <div className="flex items-center gap-3">
                    <i className="fa-solid fa-code text-gray-400"></i>
                    <span className="font-semibold text-gray-400 text-sm sm:text-base">
                      Technologies
                    </span>
                  </div>

                  <span className="text-pink-600 font-semibold text-sm sm:text-base">
                    React, Laravel
                  </span>
                </div>

              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-8 sm:mt-12">

            {/* Experience */}
            <div className="bg-[#151515] border border-blue-800 rounded-xl p-5 sm:p-6 lg:p-8 hover:border-blue-500/30 transition-colors">

              <div className="flex flex-col justify-center">

                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 h-12 w-12 sm:h-14 sm:w-14 shrink-0 flex items-center justify-center shadow-lg rounded-full text-blue-600">
                    <i className="fa-regular fa-calendar"></i>
                  </div>

                  <h3 className="text-3xl sm:text-4xl font-bold text-blue-600">
                    4+
                  </h3>
                </div>

                <p className="mt-3 text-white text-base sm:text-lg">
                  Years
                </p>

                <div className="w-full h-1 bg-blue-600 mt-4 rounded-full"></div>
              </div>
            </div>

            {/* Projects */}
            <div className="bg-[#151515] border border-purple-800 rounded-xl p-5 sm:p-6 lg:p-8 hover:border-purple-500/30 transition-colors">

              <div className="flex flex-col justify-center">

                <div className="flex items-center gap-3">
                  <div className="bg-purple-100 h-12 w-12 sm:h-14 sm:w-14 shrink-0 flex items-center justify-center shadow-lg rounded-full text-purple-600">
                    <i className="fa-regular fa-folder-open"></i>
                  </div>

                  <h3 className="text-3xl sm:text-4xl font-bold text-purple-600">
                    10+
                  </h3>
                </div>

                <p className="mt-3 text-white text-base sm:text-lg">
                  Projects
                </p>

                <div className="w-full h-1 bg-purple-600 mt-4 rounded-full"></div>
              </div>
            </div>

            {/* Technologies */}
            <div className="bg-[#151515] border border-yellow-800 rounded-xl p-5 sm:p-6 lg:p-8 hover:border-yellow-500/30 transition-colors">

              <div className="flex flex-col justify-center">

                <div className="flex items-center gap-3">
                  <div className="bg-yellow-100 h-12 w-12 sm:h-14 sm:w-14 shrink-0 flex items-center justify-center shadow-lg rounded-full text-yellow-600">
                    <i className="fa-solid fa-code"></i>
                  </div>

                  <h3 className="text-3xl sm:text-4xl font-bold text-yellow-600">
                    10+
                  </h3>
                </div>

                <p className="mt-3 text-white text-base sm:text-lg">
                  Technologies
                </p>

                <div className="w-full h-1 bg-yellow-600 mt-4 rounded-full"></div>
              </div>
            </div>

            {/* Dedication */}
            <div className="bg-[#151515] border border-green-800 rounded-xl p-5 sm:p-6 lg:p-8 hover:border-green-500/30 transition-colors">

              <div className="flex flex-col justify-center">

                <div className="flex items-center gap-3">
                  <div className="bg-green-100 h-12 w-12 sm:h-14 sm:w-14 shrink-0 flex items-center justify-center shadow-lg rounded-full text-green-600">
                    <i className="fa-solid fa-trophy"></i>
                  </div>

                  <h3 className="text-3xl sm:text-4xl font-bold text-green-600">
                    100%
                  </h3>
                </div>

                <p className="mt-3 text-white text-base sm:text-lg">
                  Dedication
                </p>

                <div className="w-full h-1 bg-green-600 mt-4 rounded-full"></div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default About;
