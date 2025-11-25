import React from "react";
import { 
  FaHtml5, 
  FaJava, 
  FaPython, 
  FaNodeJs, 
  FaGitAlt, 
  FaReact 
} from "react-icons/fa";

import { 
  SiTailwindcss, 
  SiJavascript, 
  SiMongodb, 
  SiExpress 
} from "react-icons/si";


// ------------------------------
// Programming Languages Section
// ------------------------------
const programmingLanguages = [
  {
    name: "Java",
    icon: <FaJava className="w-12 h-12 text-orange-500" />,
    desc: "Object-oriented programming and backend development.",
  },
  {
    name: "Python",
    icon: <FaPython className="w-12 h-12 text-yellow-300" />,
    desc: "Scripting, automation, data handling, and backend logic.",
  },
  {
    name: "JavaScript",
    icon: <SiJavascript className="w-12 h-12 text-yellow-400" />,
    desc: "Modern ES6+ JavaScript for frontend and backend apps.",
  },
];


// ------------------------------
// Web Technologies Section
// ------------------------------
const webTechnologies = [
  {
    name: "HTML",
    icon: <FaHtml5 className="w-12 h-12 text-orange-500" />,
    desc: "Semantic, SEO-friendly markup for modern web pages.",
  },
  {
    name: "CSS / Tailwind CSS",
    icon: <SiTailwindcss className="w-12 h-12 text-blue-400" />,
    desc: "Responsive styling with utility-first TailwindCSS.",
  },
  {
    name: "React.js",
    icon: <FaReact className="w-12 h-12 text-cyan-400" />,
    desc: "High-performance UI development using components & hooks.",
  },
  {
    name: "Node.js",
    icon: <FaNodeJs className="w-12 h-12 text-green-500" />,
    desc: "Server-side JavaScript runtime for scalable apps.",
  },
  {
    name: "Express.js",
    icon: <SiExpress className="w-12 h-12 text-gray-300" />,
    desc: "Minimal backend framework for APIs & routing.",
  },
  {
    name: "MongoDB",
    icon: <SiMongodb className="w-12 h-12 text-green-400" />,
    desc: "NoSQL database for scalable and flexible data storage.",
  },
  {
    name: "Git / GitHub",
    icon: <FaGitAlt className="w-12 h-12 text-red-500" />,
    desc: "Version control, collaboration, and source code workflow.",
  },
];


// ------------------------------
// Skill Card Component
// ------------------------------
const SkillCard = ({ skill }) => (
  <div className="relative bg-gradient-to-br from-gray-800 to-gray-700 p-8 rounded-3xl shadow-xl 
                  hover:shadow-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 
                  cursor-pointer group overflow-hidden">
    <div className="flex items-center gap-5 mb-4">
      <div className="text-4xl group-hover:animate-pulse transition-transform duration-300">
        {skill.icon}
      </div>
      <h3 className="text-xl font-bold text-purple-300 group-hover:text-purple-400 transition-colors duration-300">
        {skill.name}
      </h3>
    </div>

    <p className="text-gray-300 text-sm group-hover:text-gray-200 transition-all duration-300">
      {skill.desc}
    </p>

    <div className="absolute inset-0 bg-gradient-to-t from-purple-500/10 via-transparent opacity-0 
                    group-hover:opacity-30 rounded-3xl transition-opacity duration-300 pointer-events-none"></div>
  </div>
);


// ------------------------------
// Main Skills Section
// ------------------------------
export default function Skills() {
  return (
    <div className="min-h-screen bg-gray-900 text-white py-24 px-6" id="skills">

      <h2 className="text-4xl font-bold text-center text-purple-400 mb-16">
        My Skills
      </h2>

      {/* Programming Languages */}
      <h3 className="text-3xl font-semibold text-purple-300 mb-8 text-center">
        Programming Languages
      </h3>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto mb-20">
        {programmingLanguages.map((skill, i) => (
          <SkillCard key={i} skill={skill} />
        ))}
      </div>

      {/* Web Technologies */}
      <h3 className="text-3xl font-semibold text-purple-300 mb-8 text-center">
        Web Technologies
      </h3>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-6xl mx-auto">
        {webTechnologies.map((skill, i) => (
          <SkillCard key={i} skill={skill} />
        ))}
      </div>

    </div>
  );
}
