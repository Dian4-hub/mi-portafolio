"use client";

import { Check } from "lucide-react";
import { motion } from "framer-motion";

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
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

  const projects = [
    {
      title: "VANTTI",
      subtitle: "Innovation Challenge PUCP × SAT Lima",
      category: "GovTech / Innovación",
      role: null,
      desc: "Lideré un equipo multidisciplinario para desarrollar una solución GovTech orientada a mejorar la experiencia de ciudadanos entre 35 y 60 años en el uso de los servicios digitales del SAT.",
      contributions: [
        "Liderazgo del equipo y gestión integral del proyecto.",
        "Investigación de usuarios y definición de funcionalidades principales.",
        "Diseño de solución, modelo de negocio y estrategia de implementación.",
        "Presentación del pitch final.",
      ],
      tags: ["Design Thinking", "UX Research", "Business Model Canvas"],
    },
    {
      title: "NeoTech Perú",
      subtitle: "Planificación Estratégica",
      category: null,
      role: "Directiva",
      desc: "Participé en la planificación estratégica de NeoTech, una organización enfocada en formar a la próxima generación de ingenieros y líderes tecnológicos de Latinoamérica.",
      contributions: [
        "Diseño organizacional y planeamiento estratégico.",
        "Definición de KPIs y estructuración de áreas internas.",
        "Gestión de procesos operativos y planeación de actividades anuales.",
      ],
      tags: ["Planeamiento Estratégico", "Diseño Organizacional", "Gestión por Procesos"],
    },
    {
      title: "ARCA",
      subtitle: "Gestión de Comunidad Estudiantil",
      category: null,
      role: "Directora de Comunidad",
      desc: "Lidero la gestión de la comunidad estudiantil impulsando procesos de reclutamiento, integración y desarrollo de voluntarios.",
      contributions: [
        "Reclutamiento y evaluación estructurada de candidatos.",
        "Organización del onboarding y coordinación con líderes de áreas.",
        "Gestión del talento y desarrollo de canales de comunicación interna.",
      ],
      tags: ["Gestión del Talento", "Onboarding", "Liderazgo de Equipos"],
    },
    {
      title: "Inspírate Girl UNI",
      subtitle: "Fomento STEM y Tecnología",
      category: null,
      role: "Área TIC",
      desc: "Colaboro en iniciativas que fomentan la participación de mujeres en carreras STEM mediante actividades tecnológicas y de innovación.",
      contributions: [
        "Soporte técnico y diseño de dinámicas para talleres tecnológicos.",
        "Organización y mentoría en hackathons de innovación para estudiantes.",
        "Promoción de diversidad y equidad de género en el sector tecnológico.",
      ],
      tags: ["Iniciativas STEM", "Innovación", "TIC"],
    },
  ];

  return (
    <section id="proyectos" className="py-24 relative overflow-hidden">
      <div className="w-[90%] max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2 block">
            Portafolio
          </span>
          <h2 className="font-title text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Proyectos
          </h2>
        </div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              whileHover={{ y: -5 }}
              className="glass-card rounded-2xl p-8 sm:p-10 flex flex-col gap-6 text-left"
            >
              <div className="flex flex-col gap-2">
                {project.category && (
                  <span className="text-xs font-semibold text-secondary uppercase tracking-widest">
                    {project.category}
                  </span>
                )}
                {project.role && (
                  <span className="self-start px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-[11px] font-semibold tracking-wider">
                    {project.role}
                  </span>
                )}
                <h3 className="font-title text-2xl font-bold text-white tracking-tight">
                  {project.title}
                </h3>
                <p className="text-sm font-medium text-text-muted">
                  {project.subtitle}
                </p>
              </div>

              <div className="flex flex-col gap-5 flex-grow">
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                  {project.desc}
                </p>

                <div className="flex flex-col gap-3">
                  <h4 className="text-xs sm:text-sm font-semibold text-white tracking-wider uppercase">
                    Aportes clave:
                  </h4>
                  <ul className="flex flex-col gap-2">
                    {project.contributions.map((contrib, cIdx) => (
                      <li key={cIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-text-secondary leading-relaxed">
                        <span className="w-4 h-4 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 mt-0.5 shrink-0">
                          <Check size={10} className="text-secondary" />
                        </span>
                        {contrib}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 mt-auto pt-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded bg-white/2 border border-white/6 text-xs text-text-secondary transition-all group-hover:bg-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
