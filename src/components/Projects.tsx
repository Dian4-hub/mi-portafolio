"use client";

import { Check, Award } from "lucide-react";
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
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const projects = [
    {
      title: "VANTTI",
      subtitle: "Innovation Challenge — Universidad Científica del Sur / SAT Lima (2026)",
      category: "GovTech / IA Generativa",
      role: "Líder de Innovación",
      badge: "Finalista 2026",
      desc: "Lideré un equipo multidisciplinario en el desarrollo de VANTTI, una solución GovTech que utiliza IA para mejorar el acceso ciudadano a los servicios tributarios del SAT Lima.",
      contributions: [
        "Liderazgo multidisciplinario en desarrollo de la propuesta GovTech con IA.",
        "Uso avanzado de Claude (Claude Code) para prototipado rápido y automatización.",
        "Validación con criterios de accesibilidad e inspección de experiencia de usuario (UX).",
      ],
      tags: ["GovTech", "Claude AI", "Prototipado", "UX Research", "SAT Lima"],
    },
    {
      title: "Fondo Solidario Familiar",
      subtitle: "Plataforma web de gestión financiera (2026)",
      category: "Desarrollo Full-Stack",
      role: "Desarrolladora",
      badge: "En producción",
      desc: "Diseñé y desarrollé la plataforma con la que la Junta del Fondo Solidario Familiar administra los aportes, préstamos y cronogramas de pago de sus miembros, reemplazando el registro manual.",
      contributions: [
        "Base de datos en Supabase (Postgres) con seguridad por filas (RLS) y permisos según el rol de cada usuario.",
        "Cálculo automático de cronogramas de pago, con auditoría de cada movimiento del libro.",
        "Pruebas automatizadas de la lógica y de la base de datos (Vitest y pgTAP) para proteger datos reales.",
      ],
      tags: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Claude Code"],
    },
    {
      title: "Programa A.R.C.A.",
      subtitle: "Dirección de Comunidad Tecnológica (Junio 2026 – Presente)",
      category: "Liderazgo & Dirección",
      role: "Directora General",
      badge: "Liderazgo",
      desc: "Dirección integral de 4 áreas clave (Administrativa, Institucional, Comunidad, y Marketing & Crecimiento) para fortalecer y escalar una comunidad de tecnología.",
      contributions: [
        "Coordinación interfuncional de equipos para proyectos de comunidad tech.",
        "Diseño e implementación de procesos internos para escalamiento orgánico.",
        "Planeamiento de estrategias de crecimiento e impacto institucional.",
      ],
      tags: ["Directora General", "Gestión de Procesos", "Liderazgo", "Marketing & Growth"],
    },
    {
      title: "NeoTech Peru",
      subtitle: "Operaciones y Plataforma Comunitaria (Junio 2026 – Presente)",
      category: "Operaciones & Eventos",
      role: "Coordinadora de Operaciones",
      badge: "+100 Eventos",
      desc: "Contribución directa en la formalización de NeoTech como organización sin fines de lucro, conectando a la comunidad tecnológica peruana.",
      contributions: [
        "Integración de más de 100 eventos y oportunidades tecnológicas para ~300 personas.",
        "Organización de 3 eventos presenciales de networking (+60 profesionales en dev, UX y PM).",
        "Gestión de alianzas y articulación del ecosistema tecnológico en el Perú.",
      ],
      tags: ["Networking", "Operaciones ONG", "Ecosistema Tech", "Comunidad"],
    },
    {
      title: "Migajeando Oportunidades",
      subtitle: "Internacionalización y Becas (Mayo 2026 – Presente)",
      category: "Internacionalización",
      role: "Co-Coordinadora",
      badge: "+150 Jóvenes",
      desc: "Organización y ejecución de talleres presenciales y virtuales enfocados en democratizar el acceso a becas y programas de intercambio internacional.",
      contributions: [
        "Organización de 4 talleres presenciales sobre becas internacionales alcanzando a +150 jóvenes.",
        "Ponente en sesiones virtuales y diseño de contenidos informativos.",
        "Coordinación de expansión regional hacia Áncash, Arequipa y Cusco con organizadores locales.",
      ],
      tags: ["Becas Internacionales", "Talleres", "Expansión Regional", "Voluntariado"],
    },
    {
      title: "Inspírate Girl UNI",
      subtitle: "Desarrollo Web & Difusión STEM (Febrero 2026 – Presente)",
      category: "Educación STEM & TI",
      role: "Voluntaria de TI",
      badge: "Difusión STEM",
      desc: "Desarrollo de soluciones digitales para la plataforma web de la iniciativa e impartición de charlas para introducir a niñas y adolescentes en el mundo de la tecnología.",
      contributions: [
        "Desarrollo y mantenimiento de soluciones digitales para la plataforma web.",
        "Participación activa en talleres y charlas de difusión STEM en escuelas públicas.",
        "Fomento del empoderamiento femenino en ciencia y tecnología.",
      ],
      tags: ["Desarrollo Web", "Difusión STEM", "Impacto Social", "Plataforma Digital"],
    },
  ];

  return (
    <section id="proyectos" className="py-24 relative overflow-hidden">
      <div className="w-[90%] max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2 block">
            Experiencia & Proyectos Destacados
          </span>
          <h2 className="font-title text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Proyectos e Iniciativas
          </h2>
          <p className="text-sm text-text-secondary mt-2 max-w-xl mx-auto">
            Proyectos reales de innovación tecnológica, liderazgo comunitario e impacto social.
          </p>
        </div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              whileHover={{ y: -5 }}
              className="glass-card rounded-2xl p-8 sm:p-10 flex flex-col gap-6 text-left border border-white/10"
            >
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-start gap-3">
                  <span className="text-xs font-bold text-secondary uppercase tracking-widest">
                    {project.category}
                  </span>
                  {project.badge && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary/15 border border-secondary/30 text-secondary text-[11px] font-bold tracking-wider">
                      <Award size={12} />
                      {project.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-title text-2xl font-extrabold text-white tracking-tight mt-1">
                  {project.title}
                </h3>
                <p className="text-xs font-semibold text-text-muted">
                  {project.subtitle} • <span className="text-white">{project.role}</span>
                </p>
              </div>

              <div className="flex flex-col gap-5 flex-grow">
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                  {project.desc}
                </p>

                <div className="flex flex-col gap-3">
                  <h4 className="text-xs font-bold text-white tracking-wider uppercase">
                    Logros y contribuciones:
                  </h4>
                  <ul className="flex flex-col gap-2">
                    {project.contributions.map((contrib, cIdx) => (
                      <li key={cIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-text-secondary leading-relaxed">
                        <span className="w-4 h-4 rounded-full bg-primary/15 flex items-center justify-center border border-primary/30 mt-0.5 shrink-0">
                          <Check size={10} className="text-secondary" />
                        </span>
                        {contrib}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-white/5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-xl bg-white/3 border border-white/8 text-xs font-medium text-text-secondary transition-all hover:border-secondary/40 hover:text-white"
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
