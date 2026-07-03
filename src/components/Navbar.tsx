"use client";

import { useState } from "react";
import Link from "next/link";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Games", href: "/games" },
    { name: "About", href: "/about" },
  ];

  return (
    <nav className="sticky top-4 z-50 max-w-7xl mx-auto px-4">
      <div className="rounded-3xl border border-white/40 bg-white/50 backdrop-blur-xl shadow-lg shadow-slate-200/50 px-4 md:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}

          <Link
            href="/"
            className="flex items-center gap-3 group cursor-pointer"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 blur-sm opacity-60" />

              <div className="relative h-3 w-3 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500" />
            </div>

            <span className="font-wendy text-2xl md:text-3xl text-slate-800 group-hover:text-indigo-600 transition-colors">
              LingoGame
            </span>
          </Link>

          {/* Desktop Navigation */}

          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="
                  relative
                  px-5
                  py-2
                  rounded-xl
                  text-slate-600
                  font-medium
                  transition-all
                  duration-300
                  hover:text-indigo-600
                  hover:bg-white/50
                  group
                "
              >
                {link.name}

                <span
                  className="
                    absolute
                    bottom-1
                    left-1/2
                    -translate-x-1/2
                    w-0
                    h-0.5
                    rounded-full
                    bg-gradient-to-r
                    from-violet-500
                    to-fuchsia-500
                    transition-all
                    duration-300
                    group-hover:w-3/4
                  "
                />
              </Link>
            ))}
          </div>

          {/* Mobile Button */}

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="
              md:hidden
              relative
              z-50
              w-12
              h-12
              flex
              flex-col
              gap-1.5
              justify-center
              items-center
              rounded-xl
              bg-white/70
              backdrop-blur-xl
              border
              border-white/40
              hover:bg-white
              transition-all
            "
            aria-label="Toggle menu"
          >
            <span
              className={`block w-5 h-0.5 bg-slate-700 transition-all duration-300 ${
                isMenuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />

            <span
              className={`block w-5 h-0.5 bg-slate-700 transition-all duration-300 ${
                isMenuOpen ? "opacity-0 -translate-x-2" : ""
              }`}
            />

            <span
              className={`block w-5 h-0.5 bg-slate-700 transition-all duration-300 ${
                isMenuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Overlay */}

      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Mobile Menu */}

      <div
        className={`md:hidden fixed top-0 right-0 h-full w-72 bg-white/80 backdrop-blur-2xl shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}

          <div className="flex items-center justify-between p-6 border-b border-slate-200/60">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500" />

              <h2 className="font-black text-2xl text-slate-800">Menu</h2>
            </div>

            <button
              onClick={() => setIsMenuOpen(false)}
              className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white transition-colors"
            >
              ✕
            </button>
          </div>

          {/* Links */}

          <div className="flex-1 px-4 py-6">
            <div className="space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="
                    group
                    flex
                    items-center
                    justify-between
                    px-4
                    py-4
                    rounded-2xl
                    text-slate-600
                    font-medium
                    hover:bg-white/70
                    hover:text-indigo-600
                    transition-all
                  "
                >
                  <span>{link.name}</span>

                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Footer CTA */}

          <div className="p-6">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-500 to-fuchsia-500 p-5 text-white">
              <div className="relative z-10">
                <p className="font-semibold">Start Learning</p>

                <p className="text-sm text-white/80 mt-1">
                  Explore languages and improve every day.
                </p>
              </div>

              <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
