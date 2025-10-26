import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../../assets/icons/logo.png"; // icon library
import Button from "../ui/Button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "About", path: "/about" },
    { name: "Menu", path: "/menu" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <nav className="fixed select-none px-[3%] md:px-[7%] top-0 left-0 w-full z-50  p-4 bg-transparent font-primary ">
      <div className="container mx-auto flex items-center justify-between ">
        {/* Logo */}
        <Link to="/">
          <img src={logo} alt="logo" className="w-auto h-10" />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `font-primary text-[16px] transition-colors ${
                  isActive
                    ? "text-white border-b-2 border-white pb-1"
                    : "text-white/80 hover:text-white"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
         <Button variant="primary">Reservation</Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden focus:outline-none transition-all ease-in-out duration-300"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-primary border-t border-white/20">
          <div className="flex flex-col items-center gap-4 py-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `font-primary text-lg ${
                    isActive
                      ? "text-white border-b border-white"
                      : "text-white/80 hover:text-white"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
           <Button variant="primary">Reservation</Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
