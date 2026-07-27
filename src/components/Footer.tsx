import FooterCat from "./FooterCat";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#070C16] py-12 relative z-10">
      <div className="w-[90%] max-w-6xl mx-auto flex flex-col items-center gap-6">
        
        {/* SVG animated white cat mascot */}
        <FooterCat />
        
        {/* Footer Details */}
        <div className="flex flex-col sm:flex-row justify-between items-center w-full gap-4 pt-6 border-t border-white/5">
          <p className="text-xs sm:text-sm text-text-muted text-center sm:text-left select-none">
            &copy; 2026 Diana Alexandra Flores Alvites. Todos los derechos reservados.
          </p>
          <p className="text-xs sm:text-sm text-text-secondary italic text-center sm:text-right select-none">
            "Construyendo soluciones tecnológicas con impacto."
          </p>
        </div>
      </div>
    </footer>
  );
}
