"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Sobre mí", href: "#sobre-mi" },
    { name: "Lo que hago", href: "#lo-que-hago" },
    { name: "Competencias", href: "#competencias" },
    { name: "Proyectos", href: "#proyectos" },
    { name: "Objetivos", href: "#objetivos" },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "py-3 bg-[#0B1220]/80 border-b border-white/10 backdrop-blur-xl shadow-lg shadow-black/10"
            : "py-5 bg-transparent border-b border-transparent"
        }`}
      >
        <div className="w-[90%] max-w-6xl mx-auto flex justify-between items-center">
          <a href="#" className="font-title text-xl font-bold text-white flex items-center gap-2 select-none tracking-tight">
            <span className="w-2.5 h-2.5 rounded-full bg-secondary shadow-[0_0_10px_#38BDF8] animate-pulse"></span>
            Diana Flores
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-9">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-text-secondary hover:text-white transition-colors relative py-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary transition-all duration-300 group-hover:w-full rounded-full"></span>
              </a>
            ))}
            <a
              href="#contacto"
              className="px-5 py-2 rounded-lg bg-gradient-to-r from-primary to-primary-light hover:from-primary-light hover:to-primary text-xs font-semibold text-white shadow-lg shadow-primary/20 hover:shadow-primary/45 transition-all duration-300 hover:-translate-y-0.5"
            >
              Contactarme
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-1 text-white hover:text-secondary transition-colors"
            aria-label="Abrir menú"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", bounce: 0.1, duration: 0.4 }}
            className="fixed top-0 right-0 w-[80%] max-w-[320px] h-screen bg-[#0F172A]/95 border-l border-white/10 backdrop-blur-2xl z-50 p-8 flex flex-col gap-10 shadow-2xl"
          >
            <div className="flex justify-between items-center">
              <a href="#" className="font-title text-lg font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_10px_#38BDF8]"></span>
                Diana Flores
              </a>
              <button
                onClick={() => setIsOpen(false)}
                className="text-text-secondary hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <nav className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-text-secondary hover:text-white pb-2 border-b border-white/5 transition-all"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contacto"
                onClick={() => setIsOpen(false)}
                className="mt-4 text-center py-3 rounded-lg bg-gradient-to-r from-primary to-primary-light text-white font-semibold shadow-lg shadow-primary/20"
              >
                Contactarme
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
