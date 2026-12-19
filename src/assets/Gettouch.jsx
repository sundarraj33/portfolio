
function Gettouch() {
  const contactDetails = [
    {
      title: "Email Me",
      description: "sundarrajcs1@gmail.com",
      link: "mailto:sundarrajcs1@gmail.com",
      type: "email",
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
          <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
          <rect x="2" y="4" width="20" height="16" rx="2" />
        </svg>
      ),
    },
    {
      title: "LinkedIn",
      description: "Connect with me",
      link: "https://www.linkedin.com/in/sundar33",
      type: "external",
      icon: <span className="font-bold text-xl">in</span>,
    },
    {
      title: "GitHub",
      description: "Explore my code",
      link: "https://github.com/sundarraj33",
      type: "external",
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
    },
  ];

  return (
    <section
      id="contact"
      className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5 relative bg-black"
    >

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="flex items-center gap-3 sm:gap-4 mb-8 sm:mb-10">

          <h2 className="text-2xl sm:text-3xl font-bold text-white whitespace-nowrap">
            04. Contact
          </h2>

          <div className="h-px bg-cyan-500/30 flex-1 max-w-xs" />

        </div>

        {/* Main Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 mt-6 sm:mt-10">

          {/* Left Content */}
          <div className="min-w-0">

            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Let's Build <br />
              Something <span className="text-cyan-400">Great.</span>
            </h3>

            <p className="text-gray-400 text-sm sm:text-base mt-5 sm:mt-7 leading-7 sm:leading-relaxed max-w-lg">
              I'm open to exciting opportunities, collaborations and challenging
              projects. If you are looking for a dedicated software engineer, let's
              connect!
            </p>

            {/* Contact Button */}
            <a
              href="mailto:sundarrajcs1@gmail.com"
              className="inline-flex items-center justify-center flex-wrap gap-2 sm:gap-3 mt-7 sm:mt-8 bg-cyan-500 hover:bg-cyan-400 text-black px-5 sm:px-8 py-3 sm:py-3.5 rounded-lg font-bold transition-all duration-300 shadow-[0_0_20px_rgba(6,182,212,0.3)] text-sm sm:text-base"
            >

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                <rect x="2" y="4" width="20" height="16" rx="2" />
              </svg>

              <span>Let's Talk</span>

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>

            </a>

          </div>

          {/* Right Contact Cards */}
          <div className="space-y-3 sm:space-y-4 min-w-0">

            {contactDetails.map((item) => (
              <a
                key={item.title}
                href={item.link}
                target={item.type === "external" ? "_blank" : undefined}
                rel={item.type === "external" ? "noopener noreferrer" : undefined}
                className="flex items-center gap-3 sm:gap-4 bg-[#151515] border border-white/5 p-4 sm:p-5 rounded-xl hover:border-cyan-500/40 hover:bg-[#1a1a1a] transition-all duration-300 group min-w-0"
              >

                {/* Icon */}
                <div
                  className={`p-3 rounded-lg shrink-0 transition-colors ${
                    item.title === "LinkedIn"
                      ? "bg-blue-500/10 text-blue-400"
                      : item.title === "GitHub"
                      ? "bg-white/10 text-white"
                      : "bg-cyan-500/10 text-cyan-400"
                  }`}
                >
                  {item.icon}
                </div>

                {/* Details */}
                <div className="min-w-0 flex-1">

                  <p className="text-gray-500 text-xs sm:text-sm">
                    {item.title}
                  </p>

                  <p className="text-white mt-1 text-sm sm:text-base truncate">
                    {item.description}
                  </p>

                </div>

                {/* Arrow */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-gray-500 shrink-0 group-hover:text-cyan-400 transition-colors"
                >
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>

              </a>
            ))}

            {/* Location Card */}
            <div className="flex items-center gap-3 sm:gap-4 bg-[#151515] border border-white/5 p-4 sm:p-5 rounded-xl hover:border-cyan-500/40 transition-all duration-300">

              <div className="p-3 rounded-lg bg-green-500/10 text-green-400 shrink-0">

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
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>

              </div>

              <div className="min-w-0 flex-1">

                <p className="text-gray-500 text-xs sm:text-sm">
                  Location
                </p>

                <p className="text-white mt-1 text-sm sm:text-base">
                  India | Open to Opportunities
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Gettouch;
