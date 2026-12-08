import { useState } from "react";


import html_logo from "../Images/html_logo.jpg"
import css_logo from "../Images/CSS3_logo.jpg"
import javascript_logo from "../Images/Javascript_logo.jpg"
import bootstrap_logo from "../Images/bootstrap_logo.jpg";
import tailwind_logo from "../Images/tailwind.jpg";
import react_logo from "../Images/react_logo.jpg";

import php_logo from "../Images/php_logo.jpg";
import laravel_logo from "../Images/laravel_logo.jpg";


import github_logo from "../Images/github.png";
import mysql_logo from "../Images/mysql.jpg";
import aws_logo from "../Images/AWS_logo_dark.jpg";



import code_icon from "../Images/code_icon.jpg";
import backend_icon from "../Images/backend_icon.jpg";
import tools_icon from "../Images/tools.jpg";


import bgImage from "../Images/coding_background.jpg"

export default function Skills() {

  
  return (
    <section
  id="skills"
  className="py-20 px-4 sm:px-6 border-t border-white/5 relative bg-black" 
>
  <div className="max-w-7xl mx-auto relative">
    <div className="flex items-center gap-4 mb-10">
      <h2 className="text-2xl sm:text-3xl font-bold text-white">02. My Skills</h2>
      <div className="h-[1px] bg-cyan-500/30 flex-1 max-w-xs" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div
        className="bg-[#111] border border-white/5 rounded-xl p-6 sm:p-8 hover:border-cyan-500/30 transition-all group"
        style={{ opacity: 1, transform: "none" }}
      >
        <div className="flex items-center gap-4 mb-6">
          <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-black transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={24}
              height={24}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-server"
              aria-hidden="true"
            >
              <rect width={20} height={8} x={2} y={2} rx={2} ry={2} />
              <rect width={20} height={8} x={2} y={14} rx={2} ry={2} />
              <line x1={6} x2="6.01" y1={6} y2={6} />
              <line x1={6} x2="6.01" y1={18} y2={18} />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-cyan-300">Backend Development</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1.5 rounded-md bg-white/5 text-gray-300 text-sm border border-white/5 cursor-pointer hover:border-cyan-600 hover:text-cyan-300">
            PHP
          </span>
          <span className="px-3 py-1.5 rounded-md bg-white/5 text-gray-300 text-sm border border-white/5 cursor-pointer hover:border-cyan-600 hover:text-cyan-300">
            Laravel
          </span>          
          <span className="px-3 py-1.5 rounded-md bg-white/5 text-gray-300 text-sm border border-white/5 cursor-pointer hover:border-cyan-600 hover:text-cyan-300">
            REST API
          </span>
          <span className="px-3 py-1.5 rounded-md bg-white/5 text-gray-300 text-sm border border-white/5 cursor-pointer hover:border-cyan-600 hover:text-cyan-300">
            MVC Architecture
          </span>
        </div>
      </div>
      <div
        className="bg-[#111] border border-white/5 rounded-xl p-6 sm:p-8 hover:border-cyan-500/30 transition-all group"
        style={{ opacity: 1, transform: "none" }}
      >
        <div className="flex items-center gap-4 mb-6">
          <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-black transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={24}
              height={24}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-globe"
              aria-hidden="true"
            >
              <circle cx={12} cy={12} r={10} />
              <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
              <path d="M2 12h20" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-cyan-300">Frontend Development</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1.5 rounded-md bg-white/5 text-gray-300 text-sm border border-white/5 cursor-pointer hover:border-cyan-600 hover:text-cyan-300">
            HTML5
          </span>
          <span className="px-3 py-1.5 rounded-md bg-white/5 text-gray-300 text-sm border border-white/5 cursor-pointer hover:border-cyan-600 hover:text-cyan-300">
            CSS3
          </span>
          <span className="px-3 py-1.5 rounded-md bg-white/5 text-gray-300 text-sm border border-white/5 cursor-pointer hover:border-cyan-600 hover:text-cyan-300">
            JavaScript
          </span>
          <span className="px-3 py-1.5 rounded-md bg-white/5 text-gray-300 text-sm border border-white/5 cursor-pointer hover:border-cyan-600 hover:text-cyan-300">
            bootstrap / Tailwind
          </span> 
          <span className="px-3 py-1.5 rounded-md bg-white/5 text-gray-300 text-sm border border-white/5 cursor-pointer hover:border-cyan-600 hover:text-cyan-300">
            React.js
          </span>          
          <span className="px-3 py-1.5 rounded-md bg-white/5 text-gray-300 text-sm border border-white/5 cursor-pointer hover:border-cyan-600 hover:text-cyan-300">
            AJAX
          </span>
        </div>
      </div>
      <div
        className="bg-[#111] border border-white/5 rounded-xl p-6 sm:p-8 hover:border-cyan-500/30 transition-all group"
        style={{ opacity: 1, transform: "none" }}
      >
        <div className="flex items-center gap-4 mb-6">
          <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-black transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={24}
              height={24}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-database"
              aria-hidden="true"
            >
              <ellipse cx={12} cy={5} rx={9} ry={3} />
              <path d="M3 5V19A9 3 0 0 0 21 19V5" />
              <path d="M3 12A9 3 0 0 0 21 12" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-cyan-300">Database &amp; Tools</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1.5 rounded-md bg-white/5 text-gray-300 text-sm border border-white/5 cursor-pointer hover:border-cyan-600 hover:text-cyan-300">
            MySQL
          </span>
          <span className="px-3 py-1.5 rounded-md bg-white/5 text-gray-300 text-sm border border-white/5 cursor-pointer hover:border-cyan-600 hover:text-cyan-300">
            Git
          </span>
          <span className="px-3 py-1.5 rounded-md bg-white/5 text-gray-300 text-sm border border-white/5 cursor-pointer hover:border-cyan-600 hover:text-cyan-300">
            GitHub
          </span>
          <span className="px-3 py-1.5 rounded-md bg-white/5 text-gray-300 text-sm border border-white/5 cursor-pointer hover:border-cyan-600 hover:text-cyan-300">
            Postman
          </span>
          <span className="px-3 py-1.5 rounded-md bg-white/5 text-gray-300 text-sm border border-white/5 cursor-pointer hover:border-cyan-600 hover:text-cyan-300">
            cPanel
          </span>
          <span className="px-3 py-1.5 rounded-md bg-white/5 text-gray-300 text-sm border border-white/5 cursor-pointer hover:border-cyan-600 hover:text-cyan-300">
            Linux
          </span>
        </div>
      </div>
      <div
        className="bg-[#111] border border-white/5 rounded-xl p-6 sm:p-8 hover:border-cyan-500/30 transition-all group"
        style={{ opacity: 1, transform: "none" }}
      >
        <div className="flex items-center gap-4 mb-6">
          <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-black transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={24}
              height={24}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-code-xml lucide-code-2"
              aria-hidden="true"
            >
              <path d="m18 16 4-4-4-4" />
              <path d="m6 8-4 4 4 4" />
              <path d="m14.5 4-5 16" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-cyan-300">AI &amp; Emerging Tech</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1.5 rounded-md bg-white/5 text-gray-300 text-sm border border-white/5 cursor-pointer hover:border-cyan-600 hover:text-cyan-300">
            OpenAI API Integration
          </span>
          <span className="px-3 py-1.5 rounded-md bg-white/5 text-gray-300 text-sm border border-white/5 cursor-pointer hover:border-cyan-600 hover:text-cyan-300">
            Artificial Intelligence
          </span>
          <span className="px-3 py-1.5 rounded-md bg-white/5 text-gray-300 text-sm border border-white/5 cursor-pointer hover:border-cyan-600 hover:text-cyan-300">
            Gen AI (Learning)
          </span>
        </div>
      </div>
    </div>
  </div>
</section>

  );
}