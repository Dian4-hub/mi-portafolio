"use client";

import { Lightbulb, Kanban, Users, Cpu, Award } from "lucide-react";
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
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const services = [
    {
      icon: <Users size={26} className="text-secondary" />,
      title: "Liderazgo de Comunidades Tech",
      desc: "Dirección de 4 áreas en Programa A.R.C.A. y coordinación de operaciones en NeoTech Peru, gestionando equipos y escalando iniciativas comunitarias para +300 personas.",
      stat: "+300 Beneficiarios",
    },
    {
      icon: <Lightbulb size={26} className="text-secondary" />,
      title: "GovTech & Prototipado con IA",
      desc: "Líder de Innovación en VANTTI (Finalista Innovation Challenge 2026). Prototipado ágil y automatización de tareas utilizando Claude Code enfocado en acceso ciudadano al SAT.",
      stat: "Finalista 2026",
    },
    {
      icon: <Kanban size={26} className="text-secondary" />,
      title: "Gestión de Eventos & Networking",
      desc: "Organización de eventos de networking conectando a desarrolladores, diseñadores y product managers en el ecosistema tecnológico peruano.",
      stat: "+100 Eventos Tech",
    },
    {
      icon: <Cpu size={26} className="text-secondary" />,
      title: "Educación STEM & Becas",
      desc: "Voluntaria de TI en Inspírate Girl UNI e impulsora de talleres presenciales sobre becas e intercambios internacionales beneficiando a +150 jóvenes.",
      stat: "+150 Jóvenes Impactados",
    },
  ];

  return (
    <section id="lo-que-hago" className="py-24 relative overflow-hidden">
      <div className="w-[90%] max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2 block">
            Experiencia & Liderazgo
          </span>
          <h2 className="font-title text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Lo que hago
          </h2>
          <p className="text-sm text-text-secondary mt-2 max-w-xl mx-auto">
            Combinando ingeniería empresarial, liderazgo de equipos e innovación tecnológica con impacto social.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="glass-card rounded-2xl p-8 relative overflow-hidden group flex flex-col items-start text-left justify-between gap-5 border border-white/10"
            >
              {/* Radial gradient hover glow background */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.08),transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="flex flex-col gap-4">
                {/* Icon Container */}
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/15 to-secondary/5 border border-primary/20 flex items-center justify-center transition-all duration-300 group-hover:from-primary group-hover:to-secondary group-hover:border-transparent group-hover:shadow-lg group-hover:shadow-primary/20">
                  <span className="group-hover:scale-110 group-hover:text-white transition-all duration-300">
                    {service.icon}
                  </span>
                </div>

                <h3 className="font-title text-lg font-bold text-white tracking-tight">
                  {service.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                  {service.desc}
                </p>
              </div>

              {/* Stat Badge */}
              <div className="mt-4 pt-3 border-t border-white/5 w-full flex items-center gap-1.5 text-xs font-semibold text-secondary">
                <Award size={14} />
                {service.stat}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
