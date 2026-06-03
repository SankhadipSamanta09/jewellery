"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/#" },
  ];

  return (
    <nav className="bg-white/90 backdrop-blur-md shadow-lg border-b border-violet-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-18 py-2">
          {/* Logo with Zoom Effect */}
          <div className="flex-shrink-0">
  <Link href="/" className="flex items-center">
    <div className="relative overflow-hidden rounded-xl">
      <Image
        src="/logo.png"
        alt="Logo"
        width={220}
        height={95}
        className="h-16 w-auto"
        priority
      />
    </div>
  </Link>
</div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative px-5 py-2.5 text-gray-700 font-semibold text-sm tracking-wide transition-all duration-300 ease-out group"
              >
                {/* Text */}
                <span className="relative z-10 group-hover:text-violet-700 transition-colors duration-300">
                  {link.name}
                </span>
                
                {/* Normal underline line */}
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-violet-500 group-hover:w-3/4 transition-all duration-400 ease-out rounded-full" />
              </Link>
            ))}
            
            {/* Contact as CTA Button */}
            <Link
              href="/#"
              className="ml-4 px-6 py-2.5 bg-violet-600 text-white font-semibold text-sm rounded-full shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 hover:bg-violet-700 hover:-translate-y-0.5 transition-all duration-300 ease-out"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="relative p-2.5 text-violet-700 hover:text-violet-900 focus:outline-none rounded-xl hover:bg-violet-50 transition-all duration-300"
              aria-label="Toggle menu"
            >
              <div className="relative w-6 h-6">
                <span
                  className={`absolute left-0 block w-6 h-0.5 bg-current rounded-full transition-all duration-300 ease-in-out ${
                    isOpen ? "top-3 rotate-45" : "top-1"
                  }`}
                />
                <span
                  className={`absolute left-0 top-3 block w-6 h-0.5 bg-current rounded-full transition-all duration-300 ease-in-out ${
                    isOpen ? "opacity-0 scale-0" : "opacity-100 scale-100"
                  }`}
                />
                <span
                  className={`absolute left-0 block w-6 h-0.5 bg-current rounded-full transition-all duration-300 ease-in-out ${
                    isOpen ? "top-3 -rotate-45" : "top-5"
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pt-3 pb-6 space-y-2 bg-white/95 backdrop-blur-md border-t border-violet-100">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3.5 text-gray-700 hover:text-violet-700 hover:bg-violet-50/80 rounded-xl font-semibold text-sm transition-all duration-300 ease-out hover:translate-x-2 hover:shadow-sm"
            >
              {link.name}
            </Link>
          ))}
          
          {/* Mobile Contact CTA */}
          <div className="pt-3 px-4">
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center px-6 py-3.5 bg-violet-600 text-white font-semibold text-sm rounded-xl shadow-lg shadow-violet-500/25 hover:bg-violet-700 transition-all duration-300"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;