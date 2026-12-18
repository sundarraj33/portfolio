
function Skills() {
  const skillGroups = [
    {
      title: "Backend Development",
      icon: "fa-solid fa-server",
      skills: ["PHP", "Laravel", "REST API", "MVC Architecture"],
    },
    {
      title: "Frontend Development",
      icon: "fa-solid fa-globe",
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
      icon: "fa-solid fa-database",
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
      icon: "fa-solid fa-code",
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
      className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 border-t border-white/5 bg-black"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="flex items-center gap-3 sm:gap-4 mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white whitespace-nowrap">
            02. My Skills
          </h2>

          <div className="h-px bg-cyan-500/30 flex-1 max-w-xs" />
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">

          {skillGroups.map((group, index) => (
            <div
              key={index}
              className="bg-[#111] border border-white/5 rounded-xl 
              p-5 sm:p-6 lg:p-8 
              hover:border-cyan-500/40 
              transition-all duration-300 group min-w-0"
            >

              {/* Card Heading */}
              <div className="flex items-center gap-3 sm:gap-4 mb-5 sm:mb-6">

                <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400 
                group-hover:bg-cyan-500 group-hover:text-black 
                transition-colors shrink-0">

                  <i className={`${group.icon} text-xl`} />
                </div>

                <h3 className="text-base sm:text-lg font-bold text-cyan-300">
                  {group.title}
                </h3>

              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">

                {group.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-2 rounded-md 
                    bg-white/5 text-gray-300 
                    text-xs sm:text-sm 
                    border border-white/5 
                    hover:border-cyan-500 
                    hover:text-cyan-300 
                    transition-all duration-200 
                    cursor-default break-words"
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

export default Skills;
