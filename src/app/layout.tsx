import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Diana Alexandra Flores Alvites | Ingeniería Empresarial y de Sistemas",
  description: "Portafolio profesional de Diana Alexandra Flores Alvites. Estudiante de Ingeniería Empresarial y de Sistemas enfocada en Liderazgo, Innovación, Gestión de Proyectos y Tecnología.",
  keywords: "Diana Flores Alvites, Ingeniería Empresarial, Ingeniería de Sistemas, Project Manager, Business Analyst, Innovación, Liderazgo, Tecnología, GovTech, Ciberseguridad",
  authors: [{ name: "Diana Alexandra Flores Alvites" }],
  openGraph: {
    type: "website",
    title: "Diana Alexandra Flores Alvites | Portafolio Profesional",
    description: "Construyendo soluciones tecnológicas que generan impacto social mediante innovación, gestión estratégica y liderazgo.",
    images: ["/assets/profile.jpg"],
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${poppins.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="bg-[#0B1220] text-[#F8FAFC] font-sans antialiased overflow-x-hidden min-h-screen">
        {children}
      </body>
    </html>
  );
}
