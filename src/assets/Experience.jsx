
function Experience() {
  const responsibilities = [
    "Developed and maintained multiple e-commerce and informative websites using PHP, Laravel and CodeIgniter.",
    "Built and integrated REST APIs for multiple web and mobile applications.",
    "Worked on CRM and HRM software with multi-vendor architecture and separate databases.",
    "Implemented dynamic features, database management and business-specific workflows.",
    "Integrated OpenAI API into an examination platform to generate syllabus-based questions, analyze student test performance and provide AI-powered doubt resolution.",
    "Secure REST API integration and backend optimization.",
    "Collaborated with development teams and independently handled assigned projects.",
    "Worked on ongoing client requirements, debugging, optimization and application maintenance."
  ];

  const technologies = [
    "PHP",
    "Laravel",
    "MySQL",
    "REST API",
    "JavaScript",
    "CodeIgniter",
    "OpenAI API"
  ];

  return (
    <section
      id="experience"
      className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 border-t border-white/5 relative bg-black"
    >

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="flex items-center gap-3 sm:gap-4 mb-8 sm:mb-10">

          <h2 className="text-2xl sm:text-3xl font-bold text-white whitespace-nowrap">
            03. Experience
          </h2>

          <div className="h-px bg-cyan-500/30 flex-1 max-w-xs" />

        </div>

        {/* Experience Card */}
        <div className="bg-[#151515] border border-white/5 rounded-2xl overflow-hidden hover:border-cyan-500/30 transition-all duration-300 shadow-lg">

          {/* Header */}
          <div className="bg-black p-5 sm:p-6 lg:p-8">

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

              {/* Job Details */}
              <div className="min-w-0">

                <p className="text-cyan-400 text-xs sm:text-sm font-semibold tracking-wider mb-2">
                  PROFESSIONAL EXPERIENCE
                </p>

                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white">
                  PHP / Laravel Developer
                </h3>

                <p className="mt-3 text-cyan-400 text-base sm:text-lg font-medium">
                  National Instructional Media Institute
                </p>

              </div>

              {/* Experience Information */}
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">

                <span className="inline-flex items-center gap-2 w-fit px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-sm font-semibold">

                  <i className="fa-solid fa-briefcase"></i>
                  4+ Years Experience

                </span>

                <span className="inline-flex items-center gap-2 text-gray-400 text-sm sm:text-base">

                  <i className="fa-solid fa-location-dot text-cyan-500"></i>
                  Chennai, India

                </span>

              </div>

            </div>

          </div>

          {/* Body */}
          <div className="p-5 sm:p-6 lg:p-8">

            {/* Responsibilities */}
            <div>

              <h4 className="text-lg sm:text-xl font-bold text-white mb-5">
                Key Responsibilities & Achievements
              </h4>

              <ul className="space-y-4 text-gray-400 text-sm sm:text-base leading-7">

                {responsibilities.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 group"
                  >

                    <span className="text-cyan-500 mt-1 text-xs shrink-0 group-hover:translate-x-1 transition-transform">
                      ▶
                    </span>

                    <span className="min-w-0">
                      {item}
                    </span>

                  </li>
                ))}

              </ul>

            </div>

            {/* Technologies */}
            <div className="mt-8 pt-6 border-t border-white/10">

              <h4 className="text-white text-base sm:text-lg font-semibold mb-4">
                Technologies Used
              </h4>

              <div className="flex flex-wrap gap-2 sm:gap-3">

                {technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 sm:px-4 py-2 rounded-lg bg-white/5 text-gray-300 text-xs sm:text-sm border border-white/10 hover:border-cyan-500/50 hover:text-cyan-300 transition-all cursor-pointer"
                  >
                    {tech}
                  </span>
                ))}

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Experience;
