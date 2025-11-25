import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: "Skills", path: "/skills" },
    { name: "Contact", path: "/contact" },
  ];

  const activeClass = "text-purple-400 font-bold";

  return (
    <nav className="w-full shadow-md py-4 px-10 flex justify-between items-center fixed bg-gray-900 fixed top-0 z-50">

      {/* Logo */}
      <div className="logo text-3xl font-bold text-purple-500 cursor-pointer">
        <i className="fa-brands fa-r-project"></i>
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-8 text-lg font-medium text-purple-500">
        {navLinks.map((link, i) => (
          <NavLink
            key={i}
            to={link.path}
            className={({ isActive }) =>
              `cursor-pointer hover:opacity-50 transition ${isActive ? activeClass : ""}`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </ul>

      {/* Mobile Menu Button */}
      <div
        className="md:hidden text-2xl cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <i className={`fa-solid transition-transform duration-300 ${open ? 'fa-xmark rotate-90' : 'fa-bars'}`}></i>
      </div>

      {/* Mobile Menu */}
      <ul
        className={`absolute top-full left-0 w-full bg-gray-900 flex flex-col items-center gap-6 py-6 md:hidden text-purple-500 text-lg font-medium transition-all duration-300 ${
          open ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
        }`}
      >
        {navLinks.map((link, i) => (
          <NavLink
            key={i}
            to={link.path}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `cursor-pointer hover:opacity-50 transition ${isActive ? activeClass : ""}`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
