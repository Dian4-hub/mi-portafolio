"use client";

import { Check } from "lucide-react";
import { motion } from "framer-motion";

export default function Objectives() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const objectives = [
    {
      title: "Especializarme en Gestión de Proyectos TI",
      desc: "Desarrollar metodologías ágiles y tradicionales (Scrum, PMI) para guiar proyectos de software y sistemas empresariales complejos.",
    },
    {
      title: "Desarrollar experiencia en Ciberseguridad",
      desc: "Aprender sobre seguridad de la información, análisis de vulnerabilidades y buenas prácticas de protección de datos organizacionales.",
    },
    {
      title: "Obtener certificaciones internacionales",
      desc: "Aspirar a certificaciones clave como CAPM/PMP, Scrum Master, Azure Fundamentals y AWS Cloud Practitioner.",
    },
    {
      title: "Participar en proyectos tecnológicos de alto impacto",
      desc: "Involucrarme en el diseño y despliegue de soluciones empresariales y sociales que transformen digitalmente las industrias.",
    },
    {
      title: "Liderar equipos multidisciplinarios",
      desc: "Guiar a profesionales de diferentes especialidades, alineando la estrategia empresarial y el desarrollo tecnológico hacia objetivos comunes.",
    },
    {
      title: "Contribuir al desarrollo tecnológico del Perú",
      desc: "Aplicar la ingeniería para resolver brechas digitales y crear soluciones locales con proyección global.",
    },
  ];

  return (
    <section id="objetivos" className="py-24 relative overflow-hidden">
      <div className="w-[90%] max-w-3xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2 block">
            Visión de Futuro
          </span>
          <h2 className="font-title text-3xl font-bold tracking-tight text-white">
            Objetivos
          </h2>
        </div>

        {/* Objectives List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-5"
        >
          {objectives.map((obj) => (
            <motion.div
              key={obj.title}
              variants={itemVariants}
              whileHover={{ x: 6 }}
              className="glass-card rounded-2xl p-5 sm:p-6 flex items-center gap-6 text-left group"
            >
              {/* Animated checkbox circle */}
              <div className="w-8 h-8 rounded-full border-2 border-primary bg-primary/10 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-primary group-hover:shadow-[0_0_10px_#2563EB]">
                <Check
                  size={14}
                  className="text-secondary opacity-0 scale-50 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 group-hover:text-white"
                />
              </div>

              <div className="flex flex-col gap-0.5">
                <h3 className="font-title text-base sm:text-lg font-semibold text-white transition-colors group-hover:text-secondary">
                  {obj.title}
                </h3>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                  {obj.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
