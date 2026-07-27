"use client";

import { CheckCircle2, Database, Network } from "lucide-react";
import { motion } from "framer-motion";

export default function Skills() {
  const competencies = [
    "Gestión de Proyectos",
    "Liderazgo",
    "Planeamiento Estratégico",
    "Innovación",
    "Transformación Digital",
    "Análisis de Datos",
    "Resolución de Problemas",
    "Trabajo en Equipo",
    "Comunicación Efectiva",
    "Aprendizaje Continuo",
  ];

  const tools = [
    {
      name: "Python",
      logo: (
        <svg viewBox="0 0 110 110" className="w-9 h-9">
          <path
            fill="#3776AB"
            d="M55 2c-13.8 0-23 1.2-28.5 5.5-8.3 6.6-8.3 16.5 0 23.1l5.5 5.5h11v-5.5c0-6.8 5.6-12.4 12.4-12.4h22v-5.5C77.4 6.8 68.8 2 55 2zm-11 11c3 0 5.5 2.5 5.5 5.5s-2.5 5.5-5.5 5.5-5.5-2.5-5.5-5.5 2.5-5.5 5.5-5.5z"
          />
          <path
            fill="#FFD343"
            d="M55 108c13.8 0 23-1.2 28.5-5.5 8.3-6.6 8.3-16.5 0-23.1l-5.5-5.5H67v5.5c0 6.8-5.6 12.4-12.4 12.4h-22v5.5c0 6.4 8.6 11.2 22.4 11.2zm11-11c-3 0-5.5-2.5-5.5-5.5s2.5-5.5 5.5-5.5 5.5 2.5 5.5 5.5-2.5 5.5-5.5 5.5z"
          />
        </svg>
      ),
    },
    {
      name: "SQL",
      logo: <Database className="w-9 h-9 text-[#336791]" />,
    },
    {
      name: "MySQL",
      logo: (
        <svg viewBox="0 0 128 128" className="w-9 h-9">
          <path
            fill="#00758F"
            d="M43.9 83c-1.3-.2-2.7-.4-4-.7-.6-.1-.8-.4-.7-1 .3-1.6 1-3.1 1.7-4.6.4-.8 1-1.6 1.5-2.4.3-.4.3-.8.1-1.2-2.1-4.3-3-8.8-2.6-13.6.4-4.8 2.1-9.1 5.1-12.8 1.9-2.3 4.2-4.1 6.8-5.6.7-.4 1-.2 1.3.4.6 1.4 1.2 2.8 1.9 4.1.3.6.3 1.1-.1 1.6-1.5 2.2-2.6 4.6-3.3 7.2-.9 3.2-1.2 6.5-1 9.8.2 3.1.9 6.1 2.2 8.9.2.5.3 1.1.5 1.6.4.9.4.9 1.4.7 6.1-1.6 12.3-2.6 18.7-3 5.4-.4 10.7-.3 16 .3 5.3.6 10.5 1.7 15.6 3.4.8.3 1 .1 1.1-.6.7-3.9.7-7.9-.1-11.8-1-5.1-3.2-9.6-6.8-13.4-3.1-3.3-7-5.5-11.3-6.9-.6-.2-.7-.5-.6-1 .4-1.6 1.1-3.1 1.8-4.6.4-.9 1-1.7 1.6-2.6.2-.3.4-.4.7-.2.6.4 1.2.8 1.8 1.2 4.9 3.3 8.7 7.5 11.5 12.5 3 5.3 4.6 11 4.7 17.1 0 5.4-1.2 10.5-3.4 15.3-.2.5-.2.9 0 1.3.9 1.7 1.8 3.5 2.7 5.2.3.6.3.6-.4.9-5 1.8-10.2 3.1-15.5 4-7.5 1.2-15 1.7-22.6 1.4-8-.3-15.9-1.3-23.7-3z"
          />
          <path
            fill="#F29111"
            d="M69.8 12.6c0 1.2-.5 2-1.5 2.5-1 .5-2.1.4-2.9-.3-.8-.7-1-1.6-.7-2.6.3-.9 1-1.6 2-1.8 1.2-.3 2.2.1 2.7.9.3.4.4.9.4 1.3zm1.1 5.9c.1 1.2-.4 2.1-1.4 2.6-1 .5-2.1.4-2.9-.3-.8-.7-1-1.7-.7-2.7.3-.9 1.1-1.6 2.1-1.8 1.1-.2 2.1.2 2.6.9.2.4.3.9.3 1.3z"
          />
        </svg>
      ),
    },
    {
      name: "Microsoft Azure",
      logo: (
        <svg viewBox="0 0 128 128" className="w-8 h-8">
          <path fill="#0089D6" d="M78.6 16.4L50.7 71.9l22.4 22.9 44.5-56.1z" />
          <path fill="#0072C6" d="M12.4 94.8l20.4-38.3L73 94.8z" />
          <path fill="#00188F" d="M12.4 94.8h60.6l23.5 16.8H26z" />
          <path fill="#00B7F3" d="M78.6 16.4L117.6 111.6H96.5L73.1 94.8l5.5-78.4z" />
        </svg>
      ),
    },
    {
      name: "Git & GitHub",
      logo: (
        <svg
          viewBox="0 0 24 24"
          className="w-9 h-9 text-white"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.2 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      ),
    },
    {
      name: "Cisco Packet Tracer",
      logo: <Network className="w-9 h-9 text-[#1CAAD9]" />,
    },
    {
      name: "Figma",
      logo: (
        <svg viewBox="0 0 128 128" className="w-7 h-7">
          <path fill="#F24E1E" d="M34 94c0-15.5 12.5-28 28-28s28 12.5 28 28-12.5 28-28 28-28-12.5-28-28z" />
          <path fill="#FF7262" d="M34 38c0-15.5 12.5-28 28-28s28 12.5 28 38c0 15.5-12.5 28-28 28H34V38z" />
          <path fill="#A259FF" d="M34 66c0-15.5 12.5-28 28-28s28 12.5 28 28v28H62c-15.5 0-28-12.5-28-28z" />
          <path fill="#1ABC9C" d="M62 66c15.5 0 28 12.5 28 28v28c0 15.5-12.5 28-28 28s-28-12.5-28-28V94c0-15.5 12.5-28 28-28z" />
          <path fill="#19B5FE" d="M90 38c0 15.5-12.5 28-28 28s-28-12.5-28-28 12.5-28 28-28 28 12.5 28 28z" />
        </svg>
      ),
    },
  ];

  const badgeContainerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.05 },
    },
  };

  const badgeVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 15 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const gridContainerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.08 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="competencias" className="py-24 relative overflow-hidden">
      <div className="w-[90%] max-w-4xl mx-auto flex flex-col gap-24">
        
        {/* Competencias Sub-section */}
        <div>
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2 block">
              Habilidades clave
            </span>
            <h2 className="font-title text-3xl font-bold tracking-tight text-white">
              Competencias
            </h2>
          </div>

          <motion.div
            variants={badgeContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-wrap justify-center gap-3.5"
          >
            {competencies.map((comp) => (
              <motion.div
                key={comp}
                variants={badgeVariants}
                whileHover={{ y: -2 }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/2 border border-white/6 text-sm font-medium text-text-secondary hover:text-white hover:bg-primary/5 hover:border-secondary transition-all backdrop-blur-md select-none group"
              >
                <CheckCircle2 size={16} className="text-secondary group-hover:scale-110 transition-transform" />
                {comp}
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Herramientas Sub-section */}
        <div>
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2 block">
              Stack Técnico
            </span>
            <h2 className="font-title text-3xl font-bold tracking-tight text-white">
              Herramientas y Tecnologías
            </h2>
          </div>

          <motion.div
            variants={gridContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4"
          >
            {tools.map((tool) => (
              <motion.div
                key={tool.name}
                variants={cardVariants}
                whileHover={{ y: -5 }}
                className="glass-card rounded-xl p-4 flex flex-col items-center justify-center gap-3 group aspect-square"
              >
                <div className="h-10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {tool.logo}
                </div>
                <span className="text-xs font-semibold text-text-secondary group-hover:text-white transition-colors text-center leading-tight">
                  {tool.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
