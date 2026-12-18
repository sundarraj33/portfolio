
import { Mail, Linkedin, Github, MapPin, ArrowUpRight } from "lucide-react";

function Gettouch() {
  const contactDetails = [
    {
      title: "Email Me",
      value: "sundarrajcs1@gmail.com",
      icon: Mail,
      link: "mailto:sundarrajcs1@gmail.com",
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
    },
    {
      title: "LinkedIn",
      value: "Connect with me",
      icon: Linkedin,
      link: "https://www.linkedin.com/in/sundar33",
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      title: "GitHub",
      value: "Explore my code",
      icon: Github,
      link: "https://github.com/sundarraj33",
      color: "text-white",
      bg: "bg-white/10",
    },
  ];

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 px-4 sm:px-6 border-t border-white/5 bg-black"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="flex items-center gap-4 mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white whitespace-nowrap">
            04. Contact
          </h2>
          <div className="h-px bg-cyan-500/30 flex-1 max-w-xs" />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 mt-10">

          {/* Left Content */}
          <div className="flex flex-col justify-center">

            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Let's Build
              <br />
              Something <span className="text-cyan-400">Great.</span>
            </h3>

            <p className="text-gray-400 text-sm sm:text-base mt-6 leading-relaxed max-w-lg">
              I'm open to exciting opportunities, collaborations and
              challenging projects. If you are looking for a dedicated
              software engineer, let's connect!
            </p>

            <a
              href="mailto:sundarrajcs1@gmail.com"
              className="inline-flex items-center justify-center gap-3 mt-8
              bg-cyan-500 hover:bg-cyan-400 text-black
              px-6 sm:px-8 py-3.5 rounded-lg font-bold
              transition-all duration-300 w-fit
              hover:shadow-[0_0_25px_rgba(6,182,212,0.3)]"
            >
              <Mail size={19} />
              Let's Talk
              <ArrowUpRight size={18} />
            </a>

          </div>

          {/* Right Contact Cards */}
          <div className="flex flex-col gap-4">

            {contactDetails.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.title}
                  href={item.link}
                  target={item.title === "Email Me" ? undefined : "_blank"}
                  rel={item.title === "Email Me" ? undefined : "noopener noreferrer"}
                  className="group flex items-center gap-4
                  bg-[#151515] border border-white/5
                  p-4 sm:p-5 rounded-xl
                  hover:border-cyan-500/40
                  hover:bg-[#1b1b1b]
                  transition-all duration-300"
                >

                  <div className={`p-3 rounded-lg ${item.bg} ${item.color} shrink-0`}>
                    <Icon size={24} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-gray-500 text-xs sm:text-sm">
                      {item.title}
                    </p>

                    <p className="text-white mt-1 text-sm sm:text-base truncate">
                      {item.value}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="text-gray-500 group-hover:text-cyan-400
                    group-hover:-translate-y-1 group-hover:translate-x-1
                    transition-all shrink-0"
                  />

                </a>
              );
            })}

            {/* Location */}
            <div className="flex items-center gap-4 bg-[#151515]
            border border-white/5 p-4 sm:p-5 rounded-xl
            hover:border-cyan-500/40 transition-all duration-300">

              <div className="p-3 rounded-lg bg-green-500/10 text-green-400 shrink-0">
                <MapPin size={24} />
              </div>

              <div className="min-w-0">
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

        {/* Bottom Text */}
        <div className="mt-16 pt-6 border-t border-white/5 text-center">
          <p className="text-gray-500 text-xs sm:text-sm">
            Have a project in mind? Let's create something amazing together.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Gettouch;
