
import linkedin from "../Images/linkedin.png";
import github from "../Images/github1.jpg";
import email from "../Images/Email.jpg";
import profile from "../Images/sundar_img_2.jpg";

function Slider() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-black"
    >

      {/* Background Dots */}
      <div className="absolute top-20 right-4 sm:right-10 md:right-32 grid grid-cols-5 gap-2 sm:gap-3 opacity-30 pointer-events-none">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-500 rounded-full"
          />
        ))}
      </div>

      <div className="absolute bottom-20 right-2 sm:right-12 grid grid-cols-5 gap-2 sm:gap-3 opacity-30 animate-bounce pointer-events-none">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-500 rounded-full"
          />
        ))}
      </div>

      {/* Floating Balls */}
      <div className="hidden md:block absolute top-40 right-1/5 w-5 h-5 bg-purple-500 rounded-full animate-bounce" />

      <div className="absolute bottom-20 left-2/5 w-4 h-4 sm:w-5 sm:h-5 bg-blue-600 rounded-full animate-bounce" />

      <div className="absolute bottom-32 left-5 sm:left-10 w-3 h-3 sm:w-4 sm:h-4 bg-blue-300 rounded-full animate-pulse" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">

          {/* Left Side */}
          <div className="text-center lg:text-left min-w-0">

            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 border border-cyan-500/30 bg-cyan-500/10 px-3 sm:px-4 py-2 rounded-full mb-5 sm:mb-6 max-w-full">

              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse shrink-0" />

              <span className="text-xs sm:text-sm text-cyan-300 font-medium tracking-wide">
                Software Engineer | Open to Opportunities
              </span>

            </div>

            {/* Name */}
            {/* <h1 className="text-4xl min-[375px]:text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-400 text-shadow-blue-50"> */}
            <h1 className="text-4xl min-[375px]:text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight text-transparent bg-clip-text text-white text-shadow-blue-50">
            Sundar{" "}Raj
            </h1>

            {/* Designation */}
            <h2 className="text-base sm:text-xl text-gray-300 mt-5 sm:mt-6 font-medium border-l-4 border-cyan-500 pl-3 sm:pl-4 inline-block lg:block">
              Software Engineer & Backend Developer
            </h2>

            {/* Description */}
            <p className="text-gray-400 mt-5 sm:mt-6 leading-7 sm:leading-8 text-sm sm:text-base max-w-xl mx-auto lg:mx-0">
              Experienced Full Stack Developer with 4+ years of expertise in
              designing, developing and maintaining scalable web applications.
              Proficient in PHP, Laravel, JavaScript, MySQL and REST API.
            </p>

            {/* Buttons */}
            <div className="flex flex-col min-[400px]:flex-row flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 mt-7 sm:mt-8">

              {/* Resume */}
              <a
                href={`${import.meta.env.BASE_URL}sundarrajcs1gmail.pdf`}
                download="Sundararaj_M_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-5 sm:px-8 py-3 rounded-xl shadow-lg hover:scale-105 hover:bg-blue-700 transition-all duration-300 text-sm sm:text-base"
              >
                <i className="fa-solid fa-download" />
                Download Resume
              </a>

              {/* Contact */}
              <a
                href="mailto:sundarrajcs1@gmail.com"
                className="inline-flex items-center justify-center gap-2 border-2 border-blue-600 text-blue-500 px-5 sm:px-8 py-3 rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-300 text-sm sm:text-base"
              >
                <i className="fa-regular fa-paper-plane" />
                Contact Me
              </a>

            </div>

            {/* Social Icons */}
            <div className="flex justify-center lg:justify-start gap-5 sm:gap-6 mt-7 sm:mt-8">

              <a
                href="https://www.linkedin.com/in/sundar33"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <img
                  src={linkedin}
                  alt="LinkedIn"
                  className="w-9 h-9 sm:w-10 sm:h-10 object-contain hover:scale-110 transition duration-300"
                />
              </a>

              <a
                href="https://github.com/sundarraj33"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <img
                  src={github}
                  alt="GitHub"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover hover:scale-110 transition duration-300"
                />
              </a>

              <a
                href="mailto:sundarrajcs1@gmail.com"
                aria-label="Email"
              >
                <img
                  src={email}
                  alt="Email"
                  className="w-9 h-9 sm:w-10 sm:h-10 object-contain hover:scale-110 transition duration-300"
                />
              </a>

            </div>

          </div>

          {/* Right Side - Profile Image */}
          <div className="flex justify-center items-center mt-6 lg:mt-0">

            <div className="relative">

              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-l from-blue-300 to-blue-500 blur-3xl opacity-30 rounded-full" />

              {/* Profile Circle */}
              <div className="relative p-2 sm:p-3 md:p-4 rounded-full border-2 border-blue-900 shadow-2xl">

                <img
                  src={profile}
                  alt="Sundar Raj - Full Stack Developer"
                  className="w-52 h-52 min-[375px]:w-60 min-[375px]:h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 object-cover rounded-full"
                />

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Slider;
