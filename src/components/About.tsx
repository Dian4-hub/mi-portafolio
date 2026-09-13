"use client";

import { GraduationCap, Award, Heart, Briefcase } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const textVariants = {
    hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: (index: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: index * 0.15,
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    }),
  };

  const highlights = [
    {
      icon: <GraduationCap className="text-secondary" size={24} />,
      title: "Educación Universitaria",
      desc: "Ingeniería Empresarial y de Sistemas (7mo ciclo) — Universidad Científica del Sur (Graduación: 2028)",
    },
    {
      icon: <Award className="text-secondary" size={24} />,
      title: "Certificación Internacional",
      desc: "Computer Architecture: CPU, Memory & Performance — Princeton University (Coursera, 2025)",
    },
    {
      icon: <Briefcase className="text-secondary" size={24} />,
      title: "Liderazgo & Gestión Tech",
      desc: "Directora General en A.R.C.A. Program & Coordinadora de Operaciones en NeoTech Peru",
    },
    {
      icon: <Heart className="text-secondary" size={24} />,
      title: "Propósito & STEM",
      desc: "Innovación GovTech con IA, voluntariado STEM y talleres de internacionalización",
    },
  ];

  return (
    <section id="sobre-mi" className="py-24 relative overflow-hidden">
      <div className="w-[90%] max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2 block">
            Perfil Profesional
          </span>
          <h2 className="font-title text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Sobre mí
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Paragraphs based on real CV */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              visible: { transition: { staggerChildren: 0.15 } },
            }}
            className="flex flex-col gap-5 text-left"
          >
            <motion.p
              variants={textVariants}
              className="text-lg font-medium text-white leading-relaxed"
            >
              Soy estudiante de <strong className="text-secondary font-semibold">Ingeniería Empresarial y de Sistemas (7mo ciclo)</strong> en la Universidad Científica del Sur, con certificación en Arquitectura de Computadoras por <strong className="text-white font-semibold">Princeton University</strong>.
            </motion.p>
            
            <motion.p
              variants={textVariants}
              className="text-sm sm:text-base text-text-secondary leading-relaxed"
            >
              Cuento con trayectoria comprobada liderando áreas estratégicas, coordinando eventos masivos y desarrollando soluciones tecnológicas con impacto social. Actualmente me desempeño como <strong className="text-white font-semibold">Directora General en el Programa A.R.C.A.</strong> y <strong className="text-white font-semibold">Coordinadora de Operaciones en NeoTech Peru</strong>.
            </motion.p>
            
            <motion.p
              variants={textVariants}
              className="text-sm sm:text-base text-text-secondary leading-relaxed"
            >
              Fui finalista en el <strong className="text-white font-semibold">Innovation Challenge 2026</strong> como Líder de Innovación del proyecto <strong className="text-secondary font-semibold">VANTTI</strong> (solución GovTech con IA para el SAT Lima). Utilizo herramientas avanzadas de IA (como Claude Code) para prototipado rápido, automatización de tareas y gestión estratégica de proyectos.
            </motion.p>
          </motion.div>

          {/* Right Side: Key stats & education cards */}
          <div className="flex flex-col gap-4">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={cardVariants}
                whileHover={{ x: 6 }}
                className="glass-card rounded-2xl p-5 flex items-start gap-4 text-left border border-white/10"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20 shadow-[0_0_15px_rgba(37,99,235,0.1)] mt-0.5">
                  {item.icon}
                </div>
                <div className="flex flex-col">
                  <h4 className="font-title text-sm font-bold text-white mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
