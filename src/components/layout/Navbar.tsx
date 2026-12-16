"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Menu, X, MapPin, Clock, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

const NAV_LINKS = [
  { label: "Servicios", href: "/servicios" },
  { label: "Suministros", href: "/servicios/venta-suministros" },
  { label: "Modalidades", href: "/domicilio-recogida-videollamada" },
  { label: "Medellín", href: "/medellin" },
  { label: "Bello", href: "/bello" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Contacto", href: "/contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const defaultWaUrl = buildWhatsAppUrl(
    "Hola C&C Especialistas, necesito orientación sobre servicio técnico."
  );

  return (
    <>
      {/* Top Bar (Contact Info) */}
      <div className="bg-brand-dark text-white py-2 text-xs md:text-sm hidden md:block">
        <div className="container mx-auto px-6 flex justify-between items-center gap-4">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <MapPin size={14} className="text-brand-accent shrink-0" aria-hidden="true" />
              {SITE_CONFIG.addressShort}
            </span>
            <span className="flex items-center gap-2">
              <Clock size={14} className="text-brand-accent shrink-0" aria-hidden="true" />
              {SITE_CONFIG.schedule.display}
            </span>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="font-medium text-gray-300">WhatsApp:</span>
            <a
              href={defaultWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-accent font-bold hover:underline flex items-center gap-1"
            >
              <Phone size={14} aria-hidden="true" /> {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        aria-label="Navegación principal"
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white/95 backdrop-blur-md shadow-lg py-3" : "bg-white py-4 shadow-sm"
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group py-1 shrink-0">
            <div className="relative w-12 h-10 sm:w-16 sm:h-12 flex-shrink-0">
              <Image
                src="/logo.webp"
                alt="C&C Especialistas en Impresión y Computadores"
                fill
                priority
                sizes="(max-width: 768px) 48px, 64px"
                className="object-contain transform group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex flex-col justify-center">
              <span className="font-extrabold text-base sm:text-xl tracking-tight text-slate-900 leading-none group-hover:text-brand-blue transition-colors whitespace-nowrap">
                C&amp;C Especialistas
              </span>
              <span className="text-[0.6rem] sm:text-[0.7rem] uppercase font-bold tracking-[0.16em] text-brand-blue mt-1 leading-none whitespace-nowrap">
                En Impresión y Computadores
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-3.5 xl:gap-6 font-semibold text-xs xl:text-sm text-gray-600">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="hover:text-brand-blue relative transition-colors group whitespace-nowrap"
              >
                {item.label}
                <span className="absolute left-0 bottom-[-4px] w-full h-[2px] bg-brand-blue scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <a
              href={defaultWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex bg-gradient-to-r from-brand-whatsapp to-green-500 text-white px-4 xl:px-5 py-2.5 rounded-full font-bold text-xs xl:text-sm items-center gap-2 whitespace-nowrap shrink-0 hover:shadow-lg hover:shadow-green-500/30 hover:scale-105 transition-all"
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>
                <span className="lg:hidden xl:inline">Escribir por </span>WhatsApp
              </span>
            </a>

            <button
              type="button"
              className="lg:hidden text-slate-800 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-blue"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-[70px] left-0 w-full bg-white shadow-2xl z-40 border-t border-gray-100 lg:hidden flex flex-col p-6 gap-4"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-base font-bold text-slate-800 hover:text-brand-blue py-1"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/servicios-web"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-semibold text-slate-500 hover:text-brand-blue py-1"
            >
              Servicios Web y Software
            </Link>
            <a
              href={defaultWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-whatsapp text-white w-full py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg mt-2"
            >
              <MessageCircle size={18} aria-hidden="true" /> Solicitar servicio por WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
