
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
    "JavaScript"
  ];

  return (
    <section
      id="experience"
      className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5 relative bg-black"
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
        <div className="bg-[#151515] border border-white/5 rounded-xl p-4 sm:p-6 lg:p-8 hover:border-cyan-500/30 transition-colors duration-300 min-w-0">

          {/* Header */}
          <div className="text-white bg-black p-4 sm:p-5 lg:p-6 rounded-lg">

            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-5">

              {/* Company Details */}
              <div className="min-w-0">

                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold">
                  PHP / Laravel Developer
                </h3>

                <p className="mt-2 text-cyan-400 text-base sm:text-lg">
                  National Instructional Media Institute
                </p>

              </div>

              {/* Experience Information */}
              <div className="flex flex-col items-start lg:items-end gap-2">

                <p className="inline-flex items-center px-4 py-2 rounded-full bg-white/5 border border-cyan-700 text-gray-300 text-sm sm:text-base font-medium">

                  <i className="fa-regular fa-calendar mr-2 text-cyan-400"></i>
                  4+ Years Experience

                </p>

                <p className="text-gray-300 text-sm sm:text-base px-1">

                  <i className="fa-solid fa-location-dot mr-2 text-cyan-400"></i>
                  Chennai, India

                </p>

              </div>

            </div>

          </div>

          {/* Experience Body */}
          <div className="p-3 sm:p-5 lg:p-6">

            {/* Responsibilities Heading */}
            <h4 className="text-lg sm:text-xl font-semibold text-cyan-300 mb-5">
              Key Responsibilities
            </h4>

            {/* Responsibilities */}
            <ul className="space-y-4 text-gray-400 text-sm sm:text-base leading-7">

              {responsibilities.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 sm:gap-4"
                >

                  <span className="text-cyan-500 mt-1 text-xs shrink-0">
                    ▶
                  </span>

                  <span className="min-w-0">
                    {item}
                  </span>

                </li>
              ))}

            </ul>

            {/* Technologies */}
            <div className="mt-7 sm:mt-8">

              <h4 className="text-base sm:text-lg font-semibold text-cyan-300 mb-4">
                Technologies Used
              </h4>

              <div className="flex flex-wrap gap-2 sm:gap-3">

                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs sm:text-sm px-3 sm:px-4 py-2 rounded-lg bg-white/5 text-gray-300 border border-white/10 hover:border-cyan-600 hover:text-cyan-300 hover:bg-cyan-500/10 transition-all duration-300 cursor-pointer"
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
