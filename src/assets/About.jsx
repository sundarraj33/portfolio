function About(){
    return(
        <>
        
   <section  id="about" className="py-20 bg-black">
    {/* <section  id="about" className="py-20 bg-gradient-to-b from-white to-blue-50"> */}
  <div className="max-w-7xl mx-auto px-6">

<div className="flex items-center gap-4 mb-10">
      <h2 className="text-2xl sm:text-3xl font-bold text-white">01. About Me</h2>
      <div className="h-[1px] bg-cyan-500/30 flex-1 max-w-xs" />
    </div>

    {/* Main Content */}
    <div className="grid lg:grid-cols-2 gap-10">

      {/* Left Card */}
      <div className="bg-dark p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all">

        <h3 className="text-3xl font-bold mb-6 text-cyan-200">
         Turning Ideas Into Reality
        </h3>
        <h4>Turning complex problems into elegant solutions.</h4>

        <p className="text-gray-300 leading-8">
          I'm Sundar Raj, a Full Stack Developer with 4+ years of
          experience in building scalable web applications using
          React, Laravel, JavaScript, MySQL and REST APIs.
        </p>

        <p className="text-gray-300 leading-8 mt-4">
          I enjoy creating modern user interfaces, solving complex
          problems and delivering high-quality software solutions.
        </p>

        <p className="text-gray-300 leading-8 mt-4">
          Currently, I am exploring Artificial Intelligence and Gen AI while expanding my frontend skills with React
        </p>

        <div className="m-3 inline-flex items-center gap-2 border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 rounded-full mb-6 ">
          <div className="text-red-600 items-center p-2">
            <i className="fa-solid fa-arrow-trend-up"></i>
          </div>
          <p className="text-cyan-300 text-md  p-2">Always learning. Always building.</p>
        </div>
      </div>

      {/* Right Card */}
      <div className="bg-[#151515] border border-white/5 rounded-xl p-6 hover:border-cyan-500/30 transition-colors cursor-pointer" >

      <div className="flex items-center gap-4 mb-4 ">

        <div className=" h-10 w-10 flex items-center justify-center rounded bg-blue-100 text-blue-600">
          <i className="fa-solid fa-border-all"></i>
        </div>
        
        <h3 className="text-3xl p-2 text-white font-bold"> Quick Information</h3>

      </div>
      

        <div className="space-y-4">

          <div className="flex justify-between border border-gray-800 border-b p-4 hover:border-cyan-500/40 ">
              <div className="flex items-center gap-4">
                <i className="fa-regular fa-calendar text-gray-400"></i>
                <span className="font-semibold text-gray-400">Experience</span>
              </div>
            <span className="text-blue-600 font-semibold">4+ Years</span>
          </div>

          <div className="flex justify-between border border-gray-800 border-b p-4 hover:border-cyan-500/40 ">
            <div className="flex items-center gap-4">
              <i className="fa-solid fa-briefcase gap-2 text-gray-400"></i>
              <span className="font-semibold text-gray-400">Role</span>
            </div>
            <span className="text-pink-600 font-semibold">Full Stack Developer</span>
          </div>

          <div className="flex justify-between border border-gray-800 border-b p-4 hover:border-cyan-500/40 ">
            <div className="flex items-center gap-4">
              <i className="fa-solid fa-location-dot gap-2 text-gray-400"></i>
              <span className="font-semibold text-gray-400">Location</span> 
            </div>
            
            <span className="text-blue-600 font-semibold">Chennai</span>
          </div>

          <div className="flex justify-between border border-gray-800 border-b p-4 hover:border-cyan-500/40 ">
            <div className="flex items-center gap-4">
              <i className="fa-solid fa-code text-gray-400"></i>
              <span className="font-semibold text-gray-400 ">Technologies</span>
            </div>
            
            <span className="text-pink-600 font-semibold">React, Laravel</span>
          </div>

        </div>

      </div>

    </div>

    {/* Stats */}
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mt-12">

   

      <div className="bg-[#151515] border border-blue-800 rounded-xl p-8 hover:border-blue-500/30 transition-colors cursor-pointer">        
        <div className="flex flex-col justify-center">
          
          <div className="flex flex-row justify-start p-2">
            <div className="bg-blue-100 h-14 w-14 flex items-center justify-center shadow-lg rounded-full gap-2 text-blue-600">
              <i class="fa-regular fa-calendar"></i>
            </div>
            <h3 className="text-4xl font-bold text-blue-600 p-2">4+</h3>
          </div>

            <p className="mt-2 text-white text-lg p-2">Years</p>
            <div className="w-full h-1 bg-blue-600 mt-4 rounded-full "></div>
        </div>
        
      </div>



      
      <div className="bg-[#151515] border border-purple-800 rounded-xl p-8 hover:border-purple-500/30 transition-colors cursor-pointer">        
        <div className="flex flex-col justify-center">
          <div className="flex flex-row justify-start p-2">
            <div className="bg-purple-100 h-14 w-14 flex items-center justify-center shadow-lg rounded-full gap-2 text-purple-600">
              <i className="fa-regular fa-folder-open"></i>
            </div>
            <h3 className="text-4xl font-bold text-purple-600 p-2">10+</h3>
          </div>
            <p className="mt-2 text-white p-2 text-lg">Projects</p>
            <div className="w-full h-1 bg-purple-600 mt-4 rounded-full "></div>
        </div>
        
      </div>





      <div className="bg-[#151515] border border-yellow-800 rounded-xl p-8 hover:border-yellow-500/30 transition-colors cursor-pointer">
                
        <div className="flex flex-col justify-center">
          <div className="flex flex-row justify-start p-2">   
            <div className="bg-yellow-100 h-14 w-14 flex items-center justify-center shadow-lg rounded-full gap-2 text-yellow-600">
              <i className="fa-solid fa-code"></i>
            </div>
            <h3 className="text-4xl font-bold text-yellow-600 p-2">10+</h3>
          </div>
            <p className="mt-2 text-white text-lg p-2">Technologies</p>
            <div className="w-full h-1 bg-yellow-600 mt-4 rounded-full "></div>
        </div>
        
      </div>




      
  <div className="bg-[#151515] border border-green-800 rounded-xl p-8 hover:border-green-500/30 transition-colors cursor-pointer">
        
        <div className="flex flex-col justify-center">
          
          <div className="flex flex-row justify-start p-2">              
            <div className="bg-green-100 h-14 w-14 flex items-center justify-center shadow-lg rounded-full gap-2 text-green-600 p-2">
              <i className="fa-solid fa-trophy"></i>
            </div>
            <h3 className="text-4xl font-bold text-green-600 p-2">100%</h3>
          </div>

            <p className="mt-2 text-white text-lg p-2">Dedication</p>
            <div className="w-full h-1 bg-green-600 mt-4 rounded-full"></div>
        </div>
        
      </div>


    </div>

  </div>
</section>
        
        
        </>
    )
}

export default About;