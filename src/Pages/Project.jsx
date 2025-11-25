import React from "react";
import { motion } from "framer-motion";
import image1 from "../assets/food2.png";
import image2 from "../assets/chat.webp";
import image3 from "../assets/portfolio.png";

const projects = [
  {
    title: "Food Delivery App",
    desc: "A MERN food delivery application with authentication, cart, admin panel & order system.",
    tech: "React · Node.js · Express · MongoDB",
    img: image1,
  },
  {
    title: "Chat Application",
    desc: "Real-time chat using Socket.io with one-to-one and group chat functionality.",
    tech: "React · Node.js · Socket.io",
    img: image2,
  },
  {
    title: "Portfolio Website",
    desc: "A modern personal portfolio website with animations, clean UI and responsive layout.",
    tech: "React · Tailwind CSS",
    img: image3,
  },
];

export default function Projects() {
  return (
    <motion.div
      id="projects"
      className="min-h-screen bg-gray-900 text-white px-6 py-20"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-4xl font-extrabold text-center text-transparent bg-clip-text 
        bg-gradient-to-r from-purple-400 to-blue-400 drop-shadow-lg mb-14"
      >
        My Projects
      </motion.h2>

      {/* Projects Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: i * 0.12 }}
            viewport={{ once: true }}
            className="rounded-3xl p-[2px] bg-gradient-to-br from-purple-600
            via-blue-500 to-pink-500 shadow-xl hover:shadow-purple-600/40 
            transition-all duration-500 group"
          >
            <div className="relative bg-gray-900 rounded-3xl overflow-hidden h-full">

              {/* Project Image */}
              <div className="overflow-hidden">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-72 object-cover group-hover:scale-110 
                  transition-transform duration-700"
                />
              </div>

              {/* Floating Title */}
              <motion.h3
                className="absolute top-4 left-4 px-4 py-1 rounded-full text-sm 
                backdrop-blur-lg bg-white/10 border border-white/20 text-purple-300 
                font-semibold shadow-md"
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                {project.title}
              </motion.h3>

              {/* Glass Hover Info */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all
                duration-500 bg-gradient-to-t from-black/60 via-black/30 to-transparent 
                flex items-end"
              >
                <div className="p-5 backdrop-blur-xl bg-black/30 rounded-t-2xl w-full">
                  <p className="text-gray-200 text-sm">{project.desc}</p>
                  <p className="text-purple-300 text-xs mt-2 tracking-wide">
                    {project.tech}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
