
export default function Skills() {
  const skillCategories = [
    {
      title: "Backend Development",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
          <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
          <line x1="6" x2="6.01" y1="6" y2="6" />
          <line x1="6" x2="6.01" y1="18" y2="18" />
        </svg>
      ),
      skills: ["PHP", "Laravel", "REST API", "MVC Architecture"],
    },
    {
      title: "Frontend Development",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
          <path d="M2 12h20" />
        </svg>
      ),
      skills: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "Bootstrap",
        "Tailwind CSS",
        "React.js",
        "AJAX",
      ],
    },
    {
      title: "Database & Tools",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5V19A9 3 0 0 0 21 19V5" />
          <path d="M3 12A9 3 0 0 0 21 12" />
        </svg>
      ),
      skills: [
        "MySQL",
        "Git",
        "GitHub",
        "Postman",
        "cPanel",
        "Linux",
      ],
    },
    {
      title: "AI & Emerging Tech",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m18 16 4-4-4-4" />
          <path d="m6 8-4 4 4 4" />
          <path d="m14.5 4-5 16" />
        </svg>
      ),
      skills: [
        "OpenAI API Integration",
        "Artificial Intelligence",
        "Gen AI (Learning)",
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5 relative bg-black"
    >

      <div className="max-w-7xl mx-auto relative">

        {/* Section Heading */}
        <div className="flex items-center gap-3 sm:gap-4 mb-8 sm:mb-10">

          <h2 className="text-2xl sm:text-3xl font-bold text-white whitespace-nowrap">
            02. My Skills
          </h2>

          <div className="h-px bg-cyan-500/30 flex-1 max-w-xs" />

        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">

          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-[#111] border border-white/5 rounded-xl p-5 sm:p-6 lg:p-8 hover:border-cyan-500/30 transition-all duration-300 group min-w-0"
            >

              {/* Card Heading */}
              <div className="flex items-center gap-3 sm:gap-4 mb-5 sm:mb-6">

                <div className="shrink-0 p-3 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-black transition-colors duration-300">

                  {category.icon}

                </div>

                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-cyan-300">
                  {category.title}
                </h3>

              </div>

              {/* Skills List */}
              <div className="flex flex-wrap gap-2 sm:gap-3">

                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 rounded-md bg-white/5 text-gray-300 text-xs sm:text-sm border border-white/5 hover:border-cyan-600 hover:text-cyan-300 hover:bg-cyan-500/10 transition-all duration-300 cursor-pointer"
                  >
                    {skill}
                  </span>
                ))}

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}
