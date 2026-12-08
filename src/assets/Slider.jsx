import linkedin from "../Images/linkedin.png";
import github from "../Images/github1.jpg";
import email from "../Images/Email.jpg";
import profile from "../Images/sundar_img_2.jpg";

import javascript_logo from "../Images/Javascript_logo.jpg"
import laravel_logo from "../Images/laravel_logo.jpg";
import mysql_logo from "../Images/mysql.jpg";
import api_logo from "../Images/API.jpg";

import blob1 from "../Images/blob1.jpg";


function Slider() {
  return (
  //  <section className="relative overflow-hidden bg-gradient-to-br from-blue-100 via-white to-blue-200">
    <section id='home' className="relative overflow-hidden bg-black">

  {/* Background Blur Effects */}
  {/* <div className="absolute top-20 left-10 w-72 h-72 bg-pink-400/20 rounded-full blur-3xl"></div> */}


  {/* <div className="absolute bottom-40 left w-72 h-72  ">
    <img src={blob1}></img>
  </div> */}

  {/* <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div> */}

  {/* Dots Pattern */}
  <div className="absolute top-24 right-10 md:right-32 grid grid-cols-5 gap-3 opacity-30">
    {[...Array(25)].map((_, i) => (
      <div
        key={i}
        className="w-2 h-2 bg-blue-500 rounded-full"
      ></div>
    ))}
  </div>

  <div className="absolute bottom-25 right-1 md:right-12 grid grid-cols-5 gap-3 opacity-30 animate-bounce">
    {[...Array(25)].map((_, i) => (
      <div
        key={i}
        className="w-2 h-2 bg-blue-500 rounded-full"
      ></div>
    ))}
  </div>
  {/* Floating Balls */}
  
  {/* <div className="invisible md:visible  absolute top-32 left-30 w-16 h-16 bg-blue-300 rounded-full animate-pulse"></div> */}
  <div className="invisible md:visible  absolute top-40 left-4/5 w-5 h-5 bg-purple-500 rounded-full animate-bounce"></div>
  <div className="absolute bottom-20 left-2/5 w-5 h-5 bg-blue-600 rounded-full animate-bounce"></div>
  <div className="absolute bottom-32 left-10 w-4 h-4 bg-blue-300 rounded-full animate-pulse"></div>

  <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

      {/* Left Side */}
      <div className="text-center lg:text-left">

        {/* <div className="inline-block px-2 py-2 rounded-full bg-blue-800 text-blue-300 mb-4">
          👋 Hello, I'm Software Engineer | Open to Opportunities
        </div> */}

          <div class="inline-flex items-center gap-2 border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 rounded-full mb-6"><span class="w-2 h-2 bg-cyan-400 rounded-full animate-pulse shrink-0"></span><span class="text-xs sm:text-sm text-cyan-300 font-medium tracking-wide">Software Engineer | Open to Opportunities</span></div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">
          Sundar{" "}Raj
        </h1>

        <h2 className="text-lg sm:text-xl text-gray-300 mt-6 font-medium border-l-4 border-cyan-500 pl-4">Software Engineer & Backend Developer</h2>

        {/* <h2 className="text-2xl md:text-4xl font-bold  mt-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent ">
          Full Stack Developer
        </h2> */}

        {/* Skills */}
        <div className="flex flex-wrap justify-center lg:justify-start gap-3 mt-6">



        {/* {[ 
          {
            title : "Laravel",
            title_img : laravel_logo
          },
          {
            title : "JavaScript",
            title_img : javascript_logo
          },
          {
            title : "MySQL",
            title_img : mysql_logo
          },
          {
            title : "REST API",
            title_img : api_logo
          }].map(
            (skill) => (
              
             <span
                key={skill.title}
                className="px-4 py-2 bg-white rounded-full shadow-md hover:shadow-lg border border-blue-100 transition hover:cursor-pointer"
              >
              <div className="flex items-center w-24 ">
                <img src={skill.title_img} className="w-8 h-8"></img>  
                <p >{skill.title}</p>
              </div>
              </span>
              
            )
          )} */}

          

        </div>

        <p className="text-gray-400 mt-6 leading-8 max-w-xl mx-auto lg:mx-0">
          Experienced Full Stack Developer with 4+ years of expertise in
          designing, developing and maintaining scalable web applications.
          Proficient in PHP, Laravel, JavaScript, MySQL and REST API.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-8">

          <a
          href={`${import.meta.env.BASE_URL}sundarrajcs1gmail.pdf`}
          download="Sundararaj_M_Resume.pdf"
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-xl shadow-lg hover:scale-105 transition-all duration-300"
          >
  <i className="fa-solid fa-download"></i> Download Resume
</a>         

          <button className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-300 cursor-pointer">
            <a href="mailto:sundarrajcs1@gmail.com"><i className="fa-regular fa-paper-plane"></i> Contact Me</a>
          </button>

        </div>

        {/* Social Icons */}
        <div className="flex justify-center lg:justify-start gap-4 mt-8">

        
          <a href="https://www.linkedin.com/in/sundar33" target="_blank">
          <img
            src={linkedin}
            className="w-10 h-10 hover:scale-110 transition cursor-pointer"
          /></a>
        

        
            <a href="https://github.com/sundarraj33" target="_blank"><img
              src={github}
              className="w-10 rounded-full h-10 hover:scale-110 transition cursor-pointer"
            /></a>
         
       
          <a  href="mailto:sundarrajcs1@gmail.com"><img
            src={email}
            className="w-10 h-10 hover:scale-110 text-white transition cursor-pointer"
          /></a>
         

        </div>

      </div>

      {/* Right Side */}
      <div className="flex justify-center">

        <div className="relative">

          {/* Glow */}
          {/* Photo background blur */}
          <div className="absolute inset-0 bg-gradient-to-l from-blue-300 to-blue-500 blur-3xl opacity-30 rounded-full"></div>

          {/* Circle */}
          <div className="relative p-4 rounded-full border-2 border-blue-900 shadow-2xl">

            <img
              src={profile}
              alt="Sundar"
              className="w-72 h-72 md:w-96 md:h-96 object-cover rounded-full"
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