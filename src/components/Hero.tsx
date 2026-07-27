"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25, filter: "blur(6px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="relative min-h-screen pt-36 pb-20 flex flex-col justify-center overflow-hidden">
      <div className="w-[90%] max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-12 md:gap-8 items-center">
        
        {/* Left Side: Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start text-left"
        >
          <motion.span
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold tracking-wide text-secondary shadow-[0_0_15px_rgba(37,99,235,0.1)] mb-6 select-none"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-secondary shadow-[0_0_8px_#38BDF8] animate-ping"></span>
            Ingeniería Empresarial y de Sistemas
          </motion.span>
          
          <motion.h1
            variants={itemVariants}
            className="font-title text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-4 text-white"
          >
            Diana Alexandra <br />
            <span className="text-gradient">Flores Alvites</span>
          </motion.h1>
          
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg font-semibold uppercase tracking-wider text-secondary mb-6"
          >
            Liderazgo • Innovación • Tecnología
          </motion.p>
          
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-text-secondary leading-relaxed border-l-3 border-primary pl-5 italic max-w-xl mb-10"
          >
            "Construyendo soluciones tecnológicas que generan impacto social mediante innovación, gestión estratégica y liderazgo."
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <a
              href="#proyectos"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-primary-light text-white font-semibold text-sm hover:from-primary-light hover:to-primary shadow-lg shadow-primary/25 hover:shadow-primary/45 transition-all duration-300 hover:-translate-y-0.5 group"
            >
              Ver proyectos
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contacto"
              className="px-6 py-3 rounded-xl bg-white/3 border border-white/8 hover:bg-white/8 hover:border-white/20 text-white font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5"
            >
              Contactarme
            </a>
          </motion.div>
        </motion.div>

        {/* Right Side: Image with Glow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="flex justify-center items-center"
        >
          <div className="relative w-72 h-72 sm:w-80 sm:h-80">
            {/* Pulsating background glow behind the profile circle */}
            <div className="absolute inset-[-10px] rounded-full bg-gradient-to-r from-primary to-secondary blur-2xl opacity-40 animate-[spin_10s_linear_infinite] pointer-events-none" />
            
            {/* Profile circular container */}
            <div className="relative w-full h-full rounded-full overflow-hidden border-3 border-white/10 bg-[#0F172A] z-10 group shadow-2xl">
              <Image
                src="/assets/profile.png"
                alt="Diana Alexandra Flores Alvites"
                fill
                priority
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 288px, 320px"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Smooth Scroll Indicator */}
      <motion.a
        href="#sobre-mi"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted hover:text-text-secondary text-xs tracking-widest uppercase transition-colors"
      >
        <span className="w-5 h-8 border-2 border-current rounded-full relative flex justify-center">
          <span className="w-1.5 h-1.5 bg-current rounded-full absolute top-1.5 animate-[bounce_1.6s_infinite_ease-in-out]"></span>
        </span>
        Desplazar
      </motion.a>
    </section>
  );
}
