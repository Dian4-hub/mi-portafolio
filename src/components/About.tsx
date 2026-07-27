"use client";

import { GraduationCap, Target, Heart } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const textVariants = {
    hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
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
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  const stats = [
    {
      icon: <GraduationCap className="text-secondary" size={24} />,
      title: "Educación",
      desc: "Universidad Científica del Sur",
    },
    {
      icon: <Target className="text-secondary" size={24} />,
      title: "Enfoque",
      desc: "Gestión TI & Ciberseguridad",
    },
    {
      icon: <Heart className="text-secondary" size={24} />,
      title: "Propósito",
      desc: "Soluciones con Impacto Social",
    },
  ];

  return (
    <section id="sobre-mi" className="py-24 relative overflow-hidden">
      <div className="w-[90%] max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2 block">
            Introducción
          </span>
          <h2 className="font-title text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Sobre mí
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-12 md:gap-16 items-center">
          
          {/* Left Side: Paragraphs */}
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
              Soy estudiante de Ingeniería Empresarial y de Sistemas en la Universidad Científica del Sur, apasionada por la innovación, la gestión de proyectos tecnológicos y el desarrollo de soluciones con impacto social.
            </motion.p>
            
            <motion.p
              variants={textVariants}
              className="text-sm sm:text-base text-text-secondary leading-relaxed"
            >
              Me interesa integrar la tecnología, el análisis estratégico y el liderazgo para resolver problemas reales. Actualmente participo en organizaciones estudiantiles, competencias de innovación y comunidades tecnológicas donde desarrollo habilidades en planificación, gestión de equipos y diseño de soluciones digitales.
            </motion.p>
            
            <motion.p
              variants={textVariants}
              className="text-sm sm:text-base text-text-secondary leading-relaxed"
            >
              Mi objetivo profesional es especializarme en{" "}
              <strong className="text-white font-semibold">
                Gestión de Proyectos TI, Ciberseguridad, Innovación Tecnológica y Transformación Digital
              </strong>
              , contribuyendo al desarrollo de organizaciones más eficientes y seguras.
            </motion.p>
          </motion.div>

          {/* Right Side: Key stats cards */}
          <div className="flex flex-col gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.title}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={cardVariants}
                whileHover={{ x: 8 }}
                className="glass-card rounded-2xl p-5 flex items-center gap-5"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/15 shadow-[0_0_15px_rgba(37,99,235,0.05)]">
                  {stat.icon}
                </div>
                <div className="text-left">
                  <h4 className="font-title text-sm font-semibold text-white mb-0.5">
                    {stat.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-text-secondary">
                    {stat.desc}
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
