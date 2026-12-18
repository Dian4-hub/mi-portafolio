"use client";

import { CheckCircle2, Database, ShieldCheck, Wrench, Bot, Languages } from "lucide-react";
import { motion } from "framer-motion";

export default function Skills() {
  const competencies = [
    "Gestión de Proyectos TI",
    "Liderazgo de Equipos",
    "Planeamiento Estratégico",
    "Innovación y Digitalización",
    "GovTech & Impacto Social",
    "Análisis de Datos y BI",
    "Gestión de Riesgos TI",
    "Arquitectura de Computadoras",
    "Trabajo Colaborativo",
    "Comunicación Efectiva",
  ];

  const languageBadges = [
    { lang: "Español", level: "Lengua Nativa" },
    { lang: "Inglés", level: "Intermedio - Avanzado" },
  ];

  const toolCategories = [
    {
      category: "IA Generativa & Prototipado",
      icon: <Bot className="text-secondary" size={22} />,
      tools: [
        {
          name: "Claude & Claude Code",
          role: "Prototipado Rápido, Automatización & IA Generativa",
          color: "#D97706",
          bgColor: "rgba(217, 119, 6, 0.12)",
          borderColor: "rgba(217, 119, 6, 0.35)",
          logo: (
            <svg viewBox="0 0 128 128" className="w-12 h-12">
              <path
                fill="#D97706"
                d="M64 12L16 36v56l48 24 48-24V36L64 12zm0 18l32 16-32 16-32-16 32-16zm-32 26l32 16v32L32 86V56zm64 32L64 120V88l32-16v32z"
              />
            </svg>
          ),
        },
      ],
    },
    {
      category: "Lenguajes & Bases de Datos",
      icon: <Database className="text-secondary" size={22} />,
      tools: [
        {
          name: "Python",
          role: "Análisis de Datos, Automation & Scripting",
          color: "#3776AB",
          bgColor: "rgba(55, 118, 171, 0.12)",
          borderColor: "rgba(55, 118, 171, 0.35)",
          logo: (
            <svg viewBox="0 0 128 128" className="w-12 h-12">
              <path
                fill="#3776AB"
                d="M63.7 3c-28.7 0-26.9 12.5-26.9 12.5l.1 12.9h27.4v3.9H25.6S7.2 30.1 7.2 58.7c0 28.7 16 27.6 16 27.6h9.6V73.2s-.5-15.5 15.2-15.5h26.3s14.6.2 14.6-14.1V28.2S91.6 3 63.7 3zm-14.8 9.3c2.7 0 4.9 2.2 4.9 4.9s-2.2 4.9-4.9 4.9-4.9-2.2-4.9-4.9 2.2-4.9 4.9-4.9z"
              />
              <path
                fill="#FFD43B"
                d="M64.3 125c28.7 0 26.9-12.5 26.9-12.5l-.1-12.9H63.7v-3.9h28.7s18.4 2.2 18.4-26.4c0-28.7-16-27.6-16-27.6h-9.6v13.1s.5 15.5-15.2 15.5H64.2s-14.6-.2-14.6 14.1v27.9S47.4 125 64.3 125zm14.8-9.3c-2.7 0-4.9-2.2-4.9-4.9s2.2-4.9 4.9-4.9 4.9 2.2 4.9 4.9-2.2 4.9-4.9 4.9z"
              />
            </svg>
          ),
        },
        {
          name: "Java",
          role: "Programación Orientada a Objetos & Desarrollo",
          color: "#E51F24",
          bgColor: "rgba(229, 31, 36, 0.12)",
          borderColor: "rgba(229, 31, 36, 0.35)",
          logo: (
            <svg viewBox="0 0 128 128" className="w-12 h-12">
              <path fill="#5382A1" d="M48.8 89.2c0 0-5.7 1.4-12.3 1.4-15.3 0-21.7-8.3-21.7-17 0-14.2 15.3-22.3 35.8-22.3 6 0 11.2.6 15 1.5v-7c0-7.8-4.7-12-14.7-12-8.5 0-16 2.6-21.4 5.3l-3.4-8.8C33 27 42.6 24 53.6 24c16.5 0 25.4 7.8 25.4 21.2v39.4c0 7 2.1 9.8 4.6 12l-7.4 5.7c-3.7-3.1-6.1-8-6.4-14.6-4.5 4.5-11.7 8.3-21 8.3z" />
            </svg>
          ),
        },
        {
          name: "SQL (SQL Server, MySQL, Oracle)",
          role: "Bases de Datos Relacionales & Modelado",
          color: "#00758F",
          bgColor: "rgba(0, 117, 143, 0.12)",
          borderColor: "rgba(0, 117, 143, 0.35)",
          logo: (
            <svg viewBox="0 0 128 128" className="w-12 h-12">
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
          name: "Git & GitHub",
          role: "Gestión de Código & Control de Versiones",
          color: "#F05032",
          bgColor: "rgba(240, 80, 50, 0.12)",
          borderColor: "rgba(240, 80, 50, 0.35)",
          logo: (
            <svg viewBox="0 0 128 128" className="w-12 h-12">
              <path
                fill="#F05032"
                d="M123.6 57.6L70.4 4.4c-2.4-2.4-6.3-2.4-8.7 0L48.5 17.6c-1.8-1-4-.9-5.7.3l-10-10C31.6 6.7 30 6 28.3 6c-3.7 0-6.7 3-6.7 6.7 0 1.7.7 3.3 1.9 4.5l9.9 9.9c-1.2 1.7-1.3 3.9-.3 5.7L18.6 47.3c-1.7.1-3.3.8-4.5 2-2.4 2.4-2.4 6.3 0 8.7l53.2 53.2c2.4 2.4 6.3 2.4 8.7 0l47.6-47.6c2.4-2.4 2.4-6.3 0-8.7zM66.4 111.2L20.8 65.6l10.9-10.9c1.2 1.2 2.8 1.9 4.5 1.9 2.5 0 4.7-1.4 5.8-3.5l14.1 14.1c-.2.5-.3 1-.3 1.5 0 3.7 3 6.7 6.7 6.7s6.7-3 6.7-6.7-3-6.7-6.7-6.7c-.5 0-1 .1-1.5.3L46.9 48.2c2.1-1.1 3.5-3.3 3.5-5.8 0-1.7-.7-3.3-1.9-4.5l14.5-14.5 53.2 53.2-49.8 44.6z"
              />
            </svg>
          ),
        },
      ],
    },
    {
      category: "Nube, Redes & Sistemas",
      icon: <ShieldCheck className="text-secondary" size={22} />,
      tools: [
        {
          name: "Microsoft Azure",
          role: "Infraestructura & Servicios en la Nube",
          color: "#0089D6",
          bgColor: "rgba(0, 137, 214, 0.12)",
          borderColor: "rgba(0, 137, 214, 0.35)",
          logo: (
            <svg viewBox="0 0 128 128" className="w-12 h-12">
              <path fill="#0089D6" d="M78.6 16.4L50.7 71.9l22.4 22.9 44.5-56.1z" />
              <path fill="#0072C6" d="M12.4 94.8l20.4-38.3L73 94.8z" />
              <path fill="#00188F" d="M12.4 94.8h60.6l23.5 16.8H26z" />
              <path fill="#00B7F3" d="M78.6 16.4L117.6 111.6H96.5L73.1 94.8l5.5-78.4z" />
            </svg>
          ),
        },
        {
          name: "Linux",
          role: "Administración de Sistemas & Terminal",
          color: "#FCC624",
          bgColor: "rgba(252, 198, 36, 0.12)",
          borderColor: "rgba(252, 198, 36, 0.35)",
          logo: (
            <svg viewBox="0 0 128 128" className="w-12 h-12">
              <path fill="#FCC624" d="M64 8c-18 0-28 16-28 36 0 18 6 30 12 44-6 4-16 10-16 18 0 8 10 14 32 14s32-6 32-14c0-8-10-14-16-18 6-14 12-26 12-44 0-20-10-36-28-36z" />
            </svg>
          ),
        },
        {
          name: "Cisco Packet Tracer",
          role: "Simulación de Arquitectura de Redes & Seguridad TI",
          color: "#1CAAD9",
          bgColor: "rgba(28, 170, 217, 0.12)",
          borderColor: "rgba(28, 170, 217, 0.35)",
          logo: (
            <svg viewBox="0 0 128 128" className="w-12 h-12">
              <path fill="#049FD9" d="M26 68c2.2 0 4-1.8 4-4v-8c0-2.2-1.8-4-4-4s-4 1.8-4 4v8c0 2.2 1.8 4 4 4zm19 12c2.2 0 4-1.8 4-4V44c0-2.2-1.8-4-4-4s-4 1.8-4 4v32c0 2.2 1.8 4 4 4zm19 12c2.2 0 4-1.8 4-4V32c0-2.2-1.8-4-4-4s-4 1.8-4 4v44c0 2.2 1.8 4 4 4zm19-12c2.2 0 4-1.8 4-4V44c0-2.2-1.8-4-4-4s-4 1.8-4 4v32c0 2.2 1.8 4 4 4zm19-12c2.2 0 4-1.8 4-4v-8c0-2.2-1.8-4-4-4s-4 1.8-4 4v8c0 2.2 1.8 4 4 4z" />
            </svg>
          ),
        },
      ],
    },
    {
      category: "Gestión, BI & Diseño UI/UX",
      icon: <Wrench className="text-secondary" size={22} />,
      tools: [
        {
          name: "Figma",
          role: "Diseño de Experiencia de Usuario & Prototipado Interactivo",
          color: "#A259FF",
          bgColor: "rgba(162, 89, 255, 0.12)",
          borderColor: "rgba(162, 89, 255, 0.35)",
          logo: (
            <svg viewBox="0 0 128 128" className="w-12 h-12">
              <path fill="#F24E1E" d="M34 94c0-15.5 12.5-28 28-28s28 12.5 28 28-12.5 28-28 28-28-12.5-28-28z" />
              <path fill="#FF7262" d="M34 38c0-15.5 12.5-28 28-28s28 12.5 28 38c0 15.5-12.5 28-28 28H34V38z" />
              <path fill="#A259FF" d="M34 66c0-15.5 12.5-28 28-28s28 12.5 28 28v28H62c-15.5 0-28-12.5-28-28z" />
              <path fill="#1ABC9C" d="M62 66c15.5 0 28 12.5 28 28v28c0 15.5-12.5 28-28 28s-28-12.5-28-28V94c0-15.5 12.5-28 28-28z" />
              <path fill="#19B5FE" d="M90 38c0 15.5-12.5 28-28 28s-28-12.5-28-28 12.5-28 28-28 28 12.5 28 28z" />
            </svg>
          ),
        },
        {
          name: "Microsoft Power BI",
          role: "Business Intelligence, Reportes & Analítica de Datos",
          color: "#F2C811",
          bgColor: "rgba(242, 200, 17, 0.12)",
          borderColor: "rgba(242, 200, 17, 0.35)",
          logo: (
            <svg viewBox="0 0 128 128" className="w-12 h-12">
              <path fill="#F2C811" d="M28 88h20v24H28zM54 52h20v60H54zM80 24h20v88H80z" />
            </svg>
          ),
        },
      ],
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
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const listContainerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.08 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section id="competencias" className="py-24 relative overflow-hidden">
      <div className="w-[90%] max-w-4xl mx-auto flex flex-col gap-24">
        
        {/* Competencias & Idiomas Sub-section */}
        <div>
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2 block">
              Habilidades Clave & Idiomas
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
            className="flex flex-wrap justify-center gap-3.5 mb-8"
          >
            {competencies.map((comp) => (
              <motion.div
                key={comp}
                variants={badgeVariants}
                whileHover={{ y: -2 }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/3 border border-white/8 text-sm font-medium text-text-secondary hover:text-white hover:bg-primary/10 hover:border-secondary transition-all backdrop-blur-md select-none group shadow-md"
              >
                <CheckCircle2 size={16} className="text-secondary group-hover:scale-110 transition-transform" />
                {comp}
              </motion.div>
            ))}
          </motion.div>

          {/* Idiomas */}
          <div className="flex justify-center items-center gap-4">
            {languageBadges.map((langItem) => (
              <div
                key={langItem.lang}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-secondary/10 border border-secondary/25 text-xs font-bold text-white select-none"
              >
                <Languages size={15} className="text-secondary" />
                <span>{langItem.lang}:</span>
                <span className="text-secondary">{langItem.level}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Herramientas Sub-section (Vertical Stack Layout) */}
        <div>
          <div className="text-center mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2 block">
              Stack Técnico & Software
            </span>
            <h2 className="font-title text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Herramientas y Tecnologías
            </h2>
            <p className="text-sm text-text-secondary mt-2 max-w-xl mx-auto">
              Plataformas, lenguajes y software especializados declarados en mi perfil técnico.
            </p>
          </div>

          <div className="flex flex-col gap-12">
            {toolCategories.map((cat) => (
              <div key={cat.category} className="flex flex-col gap-5">
                <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                  {cat.icon}
                  <h3 className="font-title text-lg font-bold text-white tracking-wide">
                    {cat.category}
                  </h3>
                </div>

                {/* Vertical Stack Layout */}
                <motion.div
                  variants={listContainerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  className="flex flex-col gap-4"
                >
                  {cat.tools.map((tool) => (
                    <motion.div
                      key={tool.name}
                      variants={cardVariants}
                      whileHover={{ x: 8 }}
                      className="glass-card rounded-2xl p-5 sm:p-6 flex items-center justify-between gap-6 group border border-white/10 transition-all duration-300 shadow-xl hover:shadow-2xl relative overflow-hidden"
                      style={{
                        borderColor: tool.borderColor,
                      }}
                    >
                      {/* Ambient background glow */}
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                        style={{
                          background: `radial-gradient(circle at 10% 50%, ${tool.bgColor}, transparent 60%)`,
                        }}
                      />

                      {/* Left Side: Logo & Info */}
                      <div className="flex items-center gap-5">
                        <div
                          className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 border border-white/10 group-hover:scale-110 transition-transform duration-300 shadow-md"
                          style={{ backgroundColor: tool.bgColor }}
                        >
                          {tool.logo}
                        </div>

                        <div className="flex flex-col text-left">
                          <h4 className="font-title text-lg font-bold text-white group-hover:text-secondary transition-colors">
                            {tool.name}
                          </h4>
                          <span className="text-xs sm:text-sm font-medium text-text-secondary mt-0.5">
                            {tool.role}
                          </span>
                        </div>
                      </div>

                      {/* Right Side: Status Badge */}
                      <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/3 border border-white/10 text-xs font-semibold text-text-muted group-hover:text-white group-hover:border-white/20 transition-all shrink-0">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: tool.color }}
                        />
                        Especialidad
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
