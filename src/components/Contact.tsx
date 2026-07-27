"use client";

import { useState } from "react";
import { Mail, User, Send, MessageSquare } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<{ type: "success" | "error" | ""; text: string }>({
    type: "",
    text: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: "error", text: "Por favor, completa todos los campos requeridos." });
      return;
    }

    setIsSubmitting(true);

    // Simulate mock submission delay of 1.2s
    setTimeout(() => {
      setIsSubmitting(false);
      setStatus({
        type: "success",
        text: `¡Gracias por contactarme, ${formData.name}! He recibido tu mensaje y te responderé lo antes posible.`,
      });
      setFormData({ name: "", email: "", message: "" });

      // Auto-hide success notification after 6 seconds
      setTimeout(() => {
        setStatus({ type: "", text: "" });
      }, 6000);
    }, 1200);
  };

  const socialLinks = [
    {
      name: "LinkedIn",
      handle: "Diana Alexandra Flores Alvites",
      href: "https://linkedin.com",
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
      colorClass: "bg-[#0A66C2]/10 text-[#0A66C2]",
    },
    {
      name: "GitHub",
      handle: "diana-flores",
      href: "https://github.com",
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.2 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      ),
      colorClass: "bg-white/10 text-white",
    },
    {
      name: "Instagram",
      handle: "@diana.flores",
      href: "https://instagram.com",
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
      colorClass: "bg-[#E1306C]/10 text-[#E1306C]",
    },
    {
      name: "Correo",
      handle: "diana.flores@example.com",
      href: "mailto:diana.flores@example.com",
      icon: <Mail size={20} />,
      colorClass: "bg-secondary/10 text-secondary",
    },
  ];

  return (
    <section id="contacto" className="py-24 relative overflow-hidden">
      <div className="w-[90%] max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2 block">
            Conexión
          </span>
          <h2 className="font-title text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Contacto
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-12 lg:gap-20 items-start">
          
          {/* Left Column: Social Links */}
          <div className="flex flex-col gap-6 text-left">
            <h3 className="font-title text-2xl font-bold text-white tracking-tight">
              ¿Conversamos?
            </h3>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-lg mb-4">
              Estoy disponible para proyectos, mentorías, oportunidades laborales o simplemente para conectar e intercambiar ideas sobre gestión de proyectos y tecnología.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-white/2 border border-white/5 flex items-center gap-4 transition-all duration-300 hover:bg-white/5 hover:border-white/15 hover:-translate-y-0.5"
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${link.colorClass}`}>
                    {link.icon}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider">
                      {link.name}
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-white truncate">
                      {link.handle}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="glass-card rounded-2xl p-8 sm:p-10 text-left">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-xs font-bold text-text-secondary uppercase tracking-wider">
                  Nombre Completo
                </label>
                <div className="relative flex items-center">
                  <User size={18} className="absolute left-4 text-text-muted" />
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Tu nombre"
                    required
                    className="w-full bg-[#0F172A]/60 border border-white/8 rounded-xl py-3.5 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-secondary focus:bg-[#0F172A]/80 transition-all duration-300"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-xs font-bold text-text-secondary uppercase tracking-wider">
                  Correo Electrónico
                </label>
                <div className="relative flex items-center">
                  <Mail size={18} className="absolute left-4 text-text-muted" />
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="nombre@correo.com"
                    required
                    className="w-full bg-[#0F172A]/60 border border-white/8 rounded-xl py-3.5 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-secondary focus:bg-[#0F172A]/80 transition-all duration-300"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs font-bold text-text-secondary uppercase tracking-wider">
                  Mensaje
                </label>
                <div className="relative flex items-start">
                  <MessageSquare size={18} className="absolute left-4 top-4 text-text-muted" />
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    placeholder="¿En qué puedo ayudarte?"
                    required
                    className="w-full bg-[#0F172A]/60 border border-white/8 rounded-xl py-3.5 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-secondary focus:bg-[#0F172A]/80 transition-all duration-300 resize-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-primary to-primary-light hover:from-primary-light hover:to-primary text-white font-semibold text-sm transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none shadow-lg shadow-primary/20 flex items-center justify-center gap-2 hover:-translate-y-0.5"
              >
                <span>{isSubmitting ? "Enviando..." : "Enviar Mensaje"}</span>
                <Send size={14} className={isSubmitting ? "animate-pulse" : ""} />
              </button>

              {status.text && (
                <div
                  className={`text-center text-sm font-semibold p-3.5 rounded-xl border transition-all duration-300 ${
                    status.type === "success"
                      ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                      : "bg-red-500/10 border-red-500/20 text-red-400"
                  }`}
                >
                  {status.text}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
