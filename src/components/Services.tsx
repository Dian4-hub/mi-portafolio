"use client";

import { Lightbulb, Kanban, Users, Cpu } from "lucide-react";
import { motion } from "framer-motion";

export default function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const services = [
    {
      icon: <Lightbulb size={26} className="text-secondary" />,
      title: "Innovación",
      desc: "Diseño soluciones centradas en el usuario para resolver problemas complejos mediante el uso estratégico de la tecnología.",
    },
    {
      icon: <Kanban size={26} className="text-secondary" />,
      title: "Gestión de Proyectos",
      desc: "Planificación, organización y coordinación de equipos multidisciplinarios para ejecutar proyectos tecnológicos con éxito.",
    },
    {
      icon: <Users size={26} className="text-secondary" />,
      title: "Liderazgo",
      desc: "Coordinación activa de iniciativas estudiantiles, gestión de comunidades y dirección de equipos motivados hacia un objetivo común.",
    },
    {
      icon: <Cpu size={26} className="text-secondary" />,
      title: "Tecnología",
      desc: "Profundo interés y aprendizaje constante en inteligencia artificial, análisis de datos, computación en la nube y ciberseguridad.",
    },
  ];

  return (
    <section id="lo-que-hago" className="py-24 relative overflow-hidden">
      <div className="w-[90%] max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2 block">
            Áreas de Acción
          </span>
          <h2 className="font-title text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Lo que hago
          </h2>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="glass-card rounded-2xl p-8 relative overflow-hidden group flex flex-col items-start text-left gap-5"
            >
              {/* Radial gradient hover glow background */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.06),transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Icon Container */}
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/15 to-secondary/5 border border-primary/20 flex items-center justify-center transition-all duration-300 group-hover:from-primary group-hover:to-secondary group-hover:border-transparent group-hover:shadow-lg group-hover:shadow-primary/20">
                <span className="group-hover:scale-110 group-hover:text-white transition-all duration-300">
                  {service.icon}
                </span>
              </div>

              <h3 className="font-title text-lg font-semibold text-white tracking-tight">
                {service.title}
              </h3>
              
              <p className="text-sm text-text-secondary leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
