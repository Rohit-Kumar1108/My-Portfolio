import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center px-6 ">
      {/* Hero Section */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-bold text-center mt-10 mb-4"
      >
        Hi, I'm <span className="text-purple-400">Rohit</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-lg text-gray-300 max-w-xl text-center mb-8"
      >
        A passionate MERN Stack Developer who loves building modern, fast, and visually appealing web applications.
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="flex gap-4"
      >
        <Link
          to="/projects"
          className="px-6 py-3 bg-purple-600 rounded-xl font-semibold hover:bg-purple-700 transition shadow-lg"
        >
          View Projects
        </Link>
        <Link
          to="/contact"
          className="px-6 py-3 border border-purple-500 rounded-xl font-semibold hover:bg-purple-500/20 transition"
        >
          Contact Me
        </Link>
      </motion.div>

      {/* Floating Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.6 }}
        className="mt-16 p-6 bg-gray-800 rounded-2xl shadow-xl max-w-md text-center"
      >
        <h2 className="text-2xl font-semibold mb-2 text-purple-400">What I Do</h2>
        <p className="text-gray-300">
          I develop responsive, scalable, and user-friendly web applications using React, Node.js, Express, and MongoDB.
        </p>
      </motion.div>

      {/* Social Media Icons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="flex gap-6 mt-10"
      >
        <a
          href="https://www.linkedin.com/in/rohit-kumar-1108/"
          target="_blank"
          className="text-xl hover:text-purple-400 transition"
        >
          <FaLinkedin />
        </a>

        <a
          href="https://github.com/Rohit-Kumar1108"
          target="_blank"
          className="text-xl hover:text-purple-400 transition"
        >
          <FaGithub />
        </a>

        <a
          href="mailto:rohitkumar1108@gmail.com"
          className="text-xl hover:text-purple-400 transition"
        >
          <MdEmail />
        </a>

        <a
          href="https://instagram.com/"
          target="_blank"
          className="text-xl hover:text-purple-400 transition"
        >
          <FaInstagram />
        </a>
      </motion.div>
    </div>
  );
}
