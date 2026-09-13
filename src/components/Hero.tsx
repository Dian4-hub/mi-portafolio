"use client";

import Image from "next/image";
import { ArrowRight, Download, Sparkles } from "lucide-react";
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
    hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section className="relative min-h-screen pt-36 pb-20 flex flex-col justify-center overflow-hidden">
      <div className="w-[90%] max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-12 lg:gap-8 items-center">
        
        {/* Left Side: Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start text-left"
        >
          {/* Animated Badge */}
          <motion.span
            variants={itemVariants}
            whileHover={{ scale: 1.04 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-xs font-bold tracking-wide text-secondary shadow-[0_0_20px_rgba(56,189,248,0.15)] mb-6 select-none cursor-default backdrop-blur-md"
          >
            <Sparkles size={14} className="text-secondary animate-pulse" />
            Ingeniería Empresarial y de Sistemas
          </motion.span>
          
          {/* Larger Impact Title & Name with Kinetic Motion */}
          <motion.h1
            variants={itemVariants}
            className="font-title text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight leading-[1.05] mb-6 text-white"
          >
            Diana Alexandra <br />
            <motion.span
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              className="text-gradient-animated inline-block drop-shadow-[0_0_35px_rgba(56,189,248,0.25)]"
            >
              Flores Alvites
            </motion.span>
          </motion.h1>
          
          {/* Dynamic Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-xl font-bold uppercase tracking-widest text-secondary mb-6 flex items-center gap-3"
          >
            <span className="w-8 h-[2px] bg-secondary/60 rounded-full" />
            Liderazgo • Innovación • Tecnología
          </motion.p>
          
          {/* Quote Block */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-text-secondary leading-relaxed border-l-4 border-primary pl-5 italic max-w-2xl mb-10 bg-white/2 py-2 pr-4 rounded-r-2xl border-y border-r border-white/5"
          >
            "Construyendo soluciones tecnológicas que generan impacto social mediante innovación, gestión estratégica y liderazgo."
          </motion.p>
          
          {/* Interactive CTAs */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4">
            <motion.a
              href="#proyectos"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-primary to-primary-light text-white font-bold text-sm shadow-xl shadow-primary/30 hover:shadow-primary/50 border border-white/10 transition-all group"
            >
              Ver proyectos
              <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform" />
            </motion.a>

            <motion.a
              href="#contacto"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="px-7 py-3.5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-secondary text-white font-bold text-sm transition-all shadow-md backdrop-blur-md"
            >
              Contactarme
            </motion.a>

            <motion.a
              href="/assets/CV_Diana_Flores.pdf"
              download
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-secondary/10 border border-secondary/30 hover:bg-secondary/20 text-secondary font-bold text-sm transition-all shadow-lg shadow-secondary/10"
            >
              <Download size={18} />
              Descargar CV
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right Side: Profile Picture with Floating Glow Halo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as const, delay: 0.2 }}
          className="flex justify-center items-center"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-72 h-72 sm:w-88 sm:h-88 lg:w-96 lg:h-96"
          >
            {/* Pulsating background glow behind the profile circle */}
            <div className="absolute inset-[-12px] rounded-full bg-gradient-to-r from-primary via-secondary to-primary blur-3xl opacity-40 animate-[spin_12s_linear_infinite] pointer-events-none" />
            
            {/* Profile circular container */}
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/15 bg-[#0F172A] z-10 group shadow-[0_0_50px_rgba(56,189,248,0.2)]">
              <Image
                src="/assets/profile.jpg"
                alt="Diana Alexandra Flores Alvites"
                fill
                priority
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 288px, 384px"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Smooth Scroll Indicator */}
      <motion.a
        href="#sobre-mi"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted hover:text-secondary text-xs tracking-widest uppercase transition-colors"
      >
        <span className="w-5 h-8 border-2 border-current rounded-full relative flex justify-center">
          <span className="w-1.5 h-1.5 bg-current rounded-full absolute top-1.5 animate-[bounce_1.6s_infinite_ease-in-out]"></span>
        </span>
        Desplazar
      </motion.a>
    </section>
  );
}
