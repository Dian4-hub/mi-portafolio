"use client";

import { useState } from "react";
import { Check, Target, ChevronRight, ChevronLeft, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";

export default function Objectives() {
  const [deck, setDeck] = useState<number[]>([0, 1, 2, 3, 4, 5, 6]);
  const [isFlipping, setIsFlipping] = useState(false);

  const objectives = [
    {
      title: "Especializarme en Gestión de Proyectos TI",
      category: "Gestión & Ágil",
      highlight: "planificar, gestionar y liderar proyectos tecnológicos",
      descBefore: "Desarrollar la capacidad de ",
      descAfter: ", combinando metodologías ágiles y tradicionales para convertir necesidades empresariales en soluciones de valor.",
    },
    {
      title: "Fortalecer mi especialización en Ciberseguridad",
      category: "Seguridad TI & Riesgos",
      highlight: "seguridad de la información, gestión de riesgos y protección de datos",
      descBefore: "Desarrollar conocimientos en ",
      descAfter: ", contribuyendo a construir sistemas y organizaciones más resilientes y confiables.",
    },
    {
      title: "Obtener certificaciones internacionales",
      category: "Certificaciones Cloud & PMP",
      highlight: "certificaciones reconocidas en gestión de proyectos, metodologías ágiles y tecnologías cloud",
      descBefore: "Complementar mi formación académica con ",
      descAfter: ", fortaleciendo mi perfil técnico y estratégico.",
    },
    {
      title: "Acceder a oportunidades internacionales",
      category: "Ecosistema Global",
      highlight: "intercambios, programas académicos, competencias, voluntariados y experiencias profesionales internacionales",
      descBefore: "Participar en ",
      descAfter: " que me permitan ampliar mi perspectiva, construir redes globales y aprender de distintos ecosistemas tecnológicos.",
    },
    {
      title: "Participar en proyectos de alto impacto",
      category: "Transformación Digital",
      highlight: "transformación digital e innovación",
      descBefore: "Involucrarme en proyectos de ",
      descAfter: " que utilicen la tecnología para mejorar procesos, servicios y experiencias, tanto en organizaciones como en comunidades.",
    },
    {
      title: "Liderar equipos multidisciplinarios",
      category: "Liderazgo & Personas",
      highlight: "conectar estrategia, tecnología y personas",
      descBefore: "Construir equipos capaces de ",
      descAfter: ", promoviendo la colaboración, la innovación y una cultura orientada a resultados.",
    },
    {
      title: "Generar impacto a través de la tecnología",
      category: "Desarrollo Social & Perú",
      highlight: "ampliar oportunidades, reducir brechas y desarrollar soluciones que respondan a necesidades reales",
      descBefore: "Aplicar la ingeniería y la innovación para ",
      descAfter: ", contribuyendo al desarrollo tecnológico y social del Perú y proyectando soluciones con alcance global.",
    },
  ];

  // Send top card to back of deck
  const handleNextCard = () => {
    if (isFlipping) return;
    setIsFlipping(true);
    setTimeout(() => {
      setDeck((prevDeck) => {
        const [top, ...rest] = prevDeck;
        return [...rest, top];
      });
      setIsFlipping(false);
    }, 280);
  };

  const handlePrevCard = () => {
    if (isFlipping) return;
    setIsFlipping(true);
    setTimeout(() => {
      setDeck((prevDeck) => {
        const last = prevDeck[prevDeck.length - 1];
        const rest = prevDeck.slice(0, prevDeck.length - 1);
        return [last, ...rest];
      });
      setIsFlipping(false);
    }, 280);
  };

  const currentTopIndex = deck[0];

  return (
    <section id="objetivos" className="py-24 relative overflow-hidden">
      <div className="w-[90%] max-w-4xl mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold uppercase tracking-widest text-secondary mb-3 shadow-[0_0_15px_rgba(56,189,248,0.1)]">
            <Target size={14} className="text-secondary" />
            Mazo Interactivo de Metas
          </span>
          <h2 className="font-title text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Objetivos Profesionales
          </h2>
          <p className="text-sm sm:text-base text-text-secondary mt-3 max-w-xl mx-auto">
            Haz clic en la tarjeta superior para enviarla al fondo del mazo y explorar cada objetivo profesional.
          </p>
        </div>

        {/* 3D Poker Card Deck Area */}
        <div className="relative w-full max-w-2xl min-h-[380px] sm:min-h-[340px] flex items-center justify-center my-6 perspective-[1200px]">
          {deck.map((objIndex, stackPosition) => {
            const isTop = stackPosition === 0;
            const obj = objectives[objIndex];
            
            // Only render top 4 visible cards in stack
            if (stackPosition > 3) return null;

            const translateY = stackPosition * 14;
            const translateZ = -stackPosition * 35;
            const scale = 1 - stackPosition * 0.045;
            const zIndex = 20 - stackPosition;

            return (
              <motion.div
                key={objIndex}
                onClick={isTop ? handleNextCard : undefined}
                initial={false}
                animate={{
                  y: translateY,
                  z: translateZ,
                  scale: scale,
                  rotateX: isTop ? 0 : 2,
                }}
                transition={{
                  duration: 0.4,
                  ease: [0.16, 1, 0.3, 1] as const,
                }}
                style={{
                  zIndex: zIndex,
                  transformStyle: "preserve-3d",
                }}
                className={`absolute inset-x-0 mx-auto w-full rounded-3xl p-6 sm:p-8 select-none border shadow-2xl transition-all ${
                  isTop
                    ? "cursor-pointer border-secondary/50 shadow-[0_20px_50px_rgba(56,189,248,0.2)] bg-[#0D1527] opacity-100"
                    : "pointer-events-none border-white/10 bg-[#09101F] opacity-95"
                }`}
              >
                {/* Card Content - Only render text on active top card to prevent any bleed-through */}
                <div className={`transition-opacity duration-300 ${isTop ? "opacity-100" : "opacity-0"}`}>
                  {/* Poker Card Header */}
                  <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl border border-white/15 flex items-center justify-center font-title text-xs font-bold text-secondary bg-primary/10 shadow-inner">
                        0{objIndex + 1}
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider text-secondary px-3 py-1 rounded-full bg-white/5 border border-white/10">
                        {obj.category}
                      </span>
                    </div>

                    {isTop && (
                      <span className="text-[11px] font-semibold text-text-muted flex items-center gap-1.5 animate-pulse">
                        <RefreshCw size={12} className="text-secondary" />
                        Haz clic para pasar
                      </span>
                    )}
                  </div>

                  {/* Card Main Title */}
                  <h3 className="font-title text-xl sm:text-2xl font-bold text-white mb-3 text-left leading-snug">
                    {obj.title}
                  </h3>

                  {/* Card Description */}
                  <p className="text-sm sm:text-base text-text-secondary text-left leading-relaxed">
                    {obj.descBefore}
                    <strong className="text-white font-semibold underline decoration-secondary/40 underline-offset-4">
                      {obj.highlight}
                    </strong>
                    {obj.descAfter}
                  </p>

                  {/* Card Bottom Footer */}
                  <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center text-xs text-text-muted">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Check size={14} className="text-secondary" />
                      Meta {objIndex + 1} de 7
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-secondary/80">
                      DIANA FLORES • PORTAFOLIO
                    </span>
                  </div>
                </div>

                {/* Decorative header stub for lower stacked cards */}
                {!isTop && (
                  <div className="flex items-center justify-between border-b border-white/5 pb-2 opacity-40">
                    <span className="text-xs font-bold text-secondary">
                      0{objIndex + 1} • {obj.category}
                    </span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Card Deck Navigation Controls */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-8">
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrevCard}
              className="p-3 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-secondary transition-all active:scale-95"
              aria-label="Carta anterior"
              title="Carta anterior"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Pagination Dots */}
            <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/3 border border-white/8">
              {objectives.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    const foundIndex = deck.indexOf(i);
                    if (foundIndex > 0) {
                      setDeck((prev) => [
                        ...prev.slice(foundIndex),
                        ...prev.slice(0, foundIndex),
                      ]);
                    }
                  }}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    currentTopIndex === i
                      ? "bg-secondary w-6 shadow-[0_0_10px_#38BDF8]"
                      : "bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Ir a tarjeta ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNextCard}
              className="p-3 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-secondary transition-all active:scale-95"
              aria-label="Siguiente carta"
              title="Siguiente carta"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <span className="text-xs font-semibold text-text-muted">
            Carta {currentTopIndex + 1} de 7 (Haz clic en la tarjeta para pasar)
          </span>
        </div>

      </div>
    </section>
  );
}
