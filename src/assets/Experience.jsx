import javascript_logo from "../Images/Javascript_logo.jpg"
import laravel_logo from "../Images/laravel_logo.jpg";
import mysql_logo from "../Images/mysql.jpg";
import api_logo from "../Images/API.jpg";
import react_logo from "../Images/react_logo.jpg";
import data_analysis from "../Images/data_analysis.jpg";


import Experience_logo from "../Images/exp.jpg";

function Experience() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 border-t border-white/5 relative bg-black">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        
        <div className="text-center">         
            <div className="flex items-center gap-4 mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-white ">03. Experience</h2>
              <div className="h-[1px] bg-cyan-500/30 flex-1 max-w-xs" />
            </div>          
        </div>

        {/* Experience Card */}
        <div className="bg-[#151515] border border-white/5 rounded-xl p-8 hover:border-cyan-500/30 transition-colors cursor-pointer">

          {/* Header */}
          <div className=" text-white bg-black p-4 ">
            <div className="flex flex-col lg:flex-row lg:justify-between gap-4">

              <div>
                <h3 className="text-2xl md:text-3xl font-bold">
                  PHP / Laravel Developer
                </h3>

                <p className="mt-2 text-cyan-400 text-lg">
                  National Instructional Media Institute
                </p>
              </div>

              <div className="text-left lg:text-right">
                
                <div className="text-right">                  
                  <p className="inline-block px-4 py-2 m-2 rounded-full bg-white/5 border border-cyan-700 text-gray-300 text-base font-medium w-fit">4+ Years Experience</p>
                </div>
                
                <div className="text-right">                  
                  <p className="inline-block px-2 mx-2 text-gray-300 text-lg font-medium w-fit">
                    Chennai, India
                  </p>
                </div>
                

                {/* <p className="text-blue-100 text-xl">
                  📅 Mar 2022 - Present
                </p> */}
                
                
              </div>

            </div>

          </div>

          {/* Body */}
          <div className="p-8">

            {/* Tech Stack */}
            {/* <div className="flex flex-wrap gap-3 mb-8">

              {[ 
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
                        },
                        {
                          title : "React",
                          title_img : react_logo
                        },
                        {
                          title : "Analytics",
                          title_img : data_analysis
                        },
                        
                      ].map(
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
                        )}

            </div> */}

            {/* Responsibilities */}
            <div className=" gap-5">
              

              <ul class="space-y-3 text-gray-400 text-sm sm:text-base leading-relaxed">
                
                <li class="flex items-start gap-3">
                  <span class="text-cyan-500 mt-1 text-xs shrink-0">▶</span>
                  <span>Developed and maintained multiple e-commerce and informative websites using PHP, Laravel and CodeIgniter.</span>
                </li>
                
                <li class="flex items-start gap-3">
                  <span class="text-cyan-500 mt-1 text-xs shrink-0">▶</span>
                  <span>Built and integrated REST APIs for multiple web and mobile applications.</span>
                </li>
                
                <li class="flex items-start gap-3">
                  <span class="text-cyan-500 mt-1 text-xs shrink-0">▶</span>
                  <span>Worked on CRM and HRM software with multi-vendor architecture and separate databases.</span>
                </li>
                
                <li class="flex items-start gap-3">
                  <span class="text-cyan-500 mt-1 text-xs shrink-0">▶</span>
                  <span>Implemented dynamic features, database management and business-specific workflows.</span>
                </li>
                
                <li class="flex items-start gap-3">
                  <span class="text-cyan-500 mt-1 text-xs shrink-0">▶</span>
                  <span>Integrated OpenAI API into an examination platform to generate syllabus-based questions, analyze student test performance and provide AI-powered doubt resolution.</span>
                </li>
                
                <li class="flex items-start gap-3">
                  <span class="text-cyan-500 mt-1 text-xs shrink-0">▶</span>
                  <span>Secure REST API integration and backend optimization.</span>
                </li>
                                
                
                <li class="flex items-start gap-3">
                  <span class="text-cyan-500 mt-1 text-xs shrink-0">▶</span>
                  <span>Collaborated with development teams and independently handled assigned projects.</span>
                </li>
                
                <li class="flex items-start gap-3">
                  <span class="text-cyan-500 mt-1 text-xs shrink-0">▶</span>
                  <span>Worked on ongoing client requirements, debugging, optimization and application maintenance.</span>
                </li>
              </ul>


              
            </div>


            <div class="flex flex-wrap gap-2 mt-6">
              <span class="text-[10px] sm:text-xs px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg bg-white/5 text-gray-300 border border-white/10 cursor-pointer hover:border-cyan-600 hover:text-cyan-300">PHP</span>
              <span class="text-[10px] sm:text-xs px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg bg-white/5 text-gray-300 border border-white/10 hover:border-cyan-600 hover:text-cyan-300">Laravel</span>              
              <span class="text-[10px] sm:text-xs px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg bg-white/5 text-gray-300 border border-white/10 hover:border-cyan-600 hover:text-cyan-300">MySQL</span>
              <span class="text-[10px] sm:text-xs px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg bg-white/5 text-gray-300 border border-white/10 hover:border-cyan-600 hover:text-cyan-300">REST API</span>
              <span class="text-[10px] sm:text-xs px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg bg-white/5 text-gray-300 border border-white/10 hover:border-cyan-600 hover:text-cyan-300">JavaScript</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Experience;