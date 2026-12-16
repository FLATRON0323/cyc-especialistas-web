"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Calendar, Search, Play, MapPin, PlayCircle, Wrench } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import VideoModal from "@/components/ui/VideoModal";

export default function HeroSection() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const heroWaUrl = buildWhatsAppUrl(
    "Hola C&C Especialistas, quiero agendar un diagnóstico para mi equipo. Envío foto por este chat si hace falta."
  );

  return (
    <>
      <section className="relative bg-white pt-10 pb-20 overflow-hidden border-b border-gray-100">
        {/* Background accents */}
        <div
          className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl mix-blend-multiply opacity-60 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-brand-accent/20 rounded-full blur-3xl mix-blend-multiply opacity-60 pointer-events-none"
          aria-hidden="true"
        />

        <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-12 relative z-10">
          <div className="lg:w-1/2 text-center lg:text-left pt-4 lg:pt-0">
            {/* Local Authority Pill */}
            <div className="inline-flex items-center gap-2 bg-slate-50 border border-gray-200 shadow-sm px-4 py-2 rounded-full mb-5">
              <MapPin size={15} className="text-brand-blue shrink-0" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-semibold text-slate-700">
                Taller en Santa Cruz, Medellín • {SITE_CONFIG.experienceLabel}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-1 leading-[1.15] text-slate-900 tracking-tight">
              Reparación de impresoras y computadores en el{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-blue-700">
                Valle de Aburrá
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              Atendemos desde nuestro taller en Santa Cruz (Medellín) con{" "}
              <strong className="text-slate-900">18+ años de experiencia</strong> técnica de{" "}
              {SITE_CONFIG.founderName}, cubriendo los 9 municipios del Valle de Aburrá: Medellín,
              Bello, Envigado, Itagüí, Caldas, Sabaneta, Copacabana, Girardota y La Estrella.{" "}
              <strong className="text-slate-900">
                Diagnóstico en taller desde $40.000 (abonable al costo final de la reparación)
              </strong>{" "}
              y domicilio entre <strong className="text-slate-900">$90.000 y $120.000</strong>{" "}
              según complejidad, equipo y ubicación.
            </p>

            {/* Verified Trust Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2.5 mt-6 mb-6 text-xs sm:text-sm font-bold text-slate-700">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-brand-blue shrink-0" aria-hidden="true" />
                18+ años de experiencia
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin size={16} className="text-emerald-600 shrink-0" aria-hidden="true" />
                9 municipios del Valle de Aburrá
              </span>
              <span className="flex items-center gap-1.5">
                <PlayCircle size={16} className="text-red-600 shrink-0" aria-hidden="true" />
                Canal educativo de mantenimiento de impresoras
              </span>
            </div>

            {/* Brands Support */}
            <p className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-7 text-xs font-bold text-slate-500 uppercase tracking-wider">
              <span>Marcas atendidas:</span>
              <span className="text-brand-blue">Epson</span> •{" "}
              <span className="text-brand-blue">Canon</span> •{" "}
              <span className="text-brand-blue">HP</span> •{" "}
              <span className="text-brand-blue">Brother</span> •{" "}
              <span className="text-brand-blue">Kyocera</span> •{" "}
              <span className="text-brand-blue">Ricoh</span> •{" "}
              <span className="text-brand-blue">Samsung</span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href={heroWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-dark text-white px-7 py-4 rounded-xl font-bold text-base sm:text-lg flex items-center justify-center gap-3 shadow-xl shadow-brand-dark/20 hover:bg-black hover:scale-[1.02] transition-all"
              >
                <Calendar size={20} aria-hidden="true" />
                <span>Agendar Diagnóstico</span>
              </a>
              <a
                href="#cotizador"
                className="bg-white border-2 border-gray-200 text-slate-800 px-7 py-4 rounded-xl font-bold text-base sm:text-lg flex items-center justify-center gap-2 hover:border-brand-blue hover:text-brand-blue hover:bg-blue-50 transition-all"
              >
                <Search size={18} aria-hidden="true" />
                <span>Diagnóstico Preliminar</span>
              </a>
            </div>

            {/* Quick Local Links */}
            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs font-semibold text-slate-600">
              <span>Acceso rápido por ciudad:</span>
              <Link href="/medellin" className="text-brand-blue hover:underline font-bold">
                Medellín (Santa Cruz)
              </Link>
              <span aria-hidden="true">•</span>
              <Link href="/bello" className="text-brand-blue hover:underline font-bold">
                Bello
              </Link>
              <span aria-hidden="true">•</span>
              <Link href="/envigado" className="text-brand-blue hover:underline font-bold">
                Envigado
              </Link>
            </div>
          </div>

          {/* Visual / Image Side */}
          <div className="lg:w-1/2 mt-6 lg:mt-0 relative w-full flex justify-center lg:justify-end">
            <div className="relative z-10 w-full max-w-md lg:max-w-lg">
              <div className="rounded-3xl shadow-2xl overflow-hidden border-8 border-white relative bg-gray-100 group">
                <Image
                  src="/hero-tecnico-reparacion.webp"
                  alt="Técnico especialista revisando impresora en el taller de C&C Especialistas en Santa Cruz, Medellín"
                  width={800}
                  height={600}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full object-cover transform group-hover:scale-105 transition-transform duration-700 aspect-[4/3]"
                />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 bg-slate-900/85 backdrop-blur-md text-white text-xs font-bold px-3.5 py-1.5 rounded-full flex items-center gap-2 border border-white/20 z-10 shadow-lg pointer-events-none">
                  <Wrench size={13} className="text-brand-accent" aria-hidden="true" />
                  <span>Taller en Santa Cruz, Medellín</span>
                </div>

                {/* Accessible Play Button Overlay */}
                <button
                  type="button"
                  onClick={() => setIsVideoOpen(true)}
                  aria-label="Ver video del taller y proceso de diagnóstico"
                  className="absolute inset-0 w-full h-full bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent flex items-center justify-center cursor-pointer transition-all z-10 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue"
                >
                  <span className="relative flex items-center justify-center w-20 h-20 bg-white/95 rounded-full text-brand-blue shadow-2xl group-hover:scale-110 group-hover:bg-brand-blue group-hover:text-white transition-all">
                    <Play size={32} className="ml-1" aria-hidden="true" />
                  </span>

                  <span className="absolute bottom-5 left-6 right-6 text-left text-white font-extrabold text-sm sm:text-base drop-shadow-md flex items-center justify-between gap-2">
                    <span>Conoce nuestro taller y diagnóstico</span>
                    <span className="text-[11px] bg-brand-accent text-slate-950 font-black px-2.5 py-1 rounded uppercase tracking-wider shrink-0 shadow">
                      Ver video
                    </span>
                  </span>
                </button>
              </div>

              {/* Static Trust Card */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-7 sm:-left-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3 z-20">
                <div className="bg-blue-50 text-brand-blue p-2.5 rounded-xl shrink-0">
                  <CheckCircle2 size={24} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">
                    Tarifa base confirmada
                  </p>
                  <p className="text-sm font-extrabold text-slate-900">
                    Taller desde $40.000 (abonable)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoUrl={SITE_CONFIG.videoDemoUrl}
      />
    </>
  );
}
