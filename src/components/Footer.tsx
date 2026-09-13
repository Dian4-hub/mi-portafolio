import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#070C16] py-10 relative z-10">
      <div className="w-[90%] max-w-6xl mx-auto flex flex-col items-center gap-6">
        {/* Social Icons */}
        <div className="flex items-center gap-4">
          <a
            href="https://www.linkedin.com/in/diana-flores-alvites-28059a252"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white transition-all duration-300 shadow-md hover:-translate-y-1"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a
            href="mailto:100132895@cientifica.edu.pe"
            aria-label="Correo"
            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all duration-300 shadow-md hover:-translate-y-1"
          >
            <Mail size={18} />
          </a>
          <a
            href="https://wa.me/51924975030?text=Hola%20Diana,%20vi%20tu%20portafolio%20profesional"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-emerald-400 hover:bg-emerald-500 hover:text-white transition-all duration-300 shadow-md hover:-translate-y-1"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </a>
        </div>

        {/* Footer Details */}
        <div className="flex flex-col sm:flex-row justify-between items-center w-full gap-4 select-none pt-4 border-t border-white/5">
          <p className="text-xs sm:text-sm text-text-muted text-center sm:text-left">
            &copy; 2026 Diana Alexandra Flores Alvites. Todos los derechos reservados.
          </p>
          <p className="text-xs sm:text-sm text-text-secondary italic text-center sm:text-right">
            "Construyendo soluciones tecnológicas con impacto."
          </p>
        </div>
      </div>
    </footer>
  );
}
