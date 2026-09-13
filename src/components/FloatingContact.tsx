"use client";

import { MessageCircle, Mail } from "lucide-react";
import { motion } from "framer-motion";

export default function FloatingContact() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      {/* WhatsApp Floating Button */}
      <motion.a
        href="https://wa.me/51924975030?text=Hola%20Diana,%20vi%20tu%20portafolio%20profesional"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.4 }}
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="w-12 h-12 rounded-2xl bg-[#0B1220]/90 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/10 backdrop-blur-xl hover:bg-emerald-500 hover:text-white hover:border-emerald-400 transition-all duration-300 group"
        aria-label="Contactar por WhatsApp"
        title="Contactar por WhatsApp"
      >
        <MessageCircle size={22} className="group-hover:rotate-6 transition-transform" />
      </motion.a>

      {/* Quick Email Floating Button */}
      <motion.a
        href="#contacto"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.4 }}
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="w-12 h-12 rounded-2xl bg-[#0B1220]/90 border border-primary/40 text-secondary flex items-center justify-center shadow-lg shadow-primary/20 backdrop-blur-xl hover:bg-primary hover:text-white hover:border-primary-light transition-all duration-300 group"
        aria-label="Enviar Mensaje"
        title="Ir a formulario de contacto"
      >
        <Mail size={22} className="group-hover:scale-110 transition-transform" />
      </motion.a>
    </div>
  );
}
