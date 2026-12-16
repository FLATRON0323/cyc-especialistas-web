"use client";
import { useState } from "react";
import Image from "next/image";
import { Youtube, Play } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import VideoModal from "@/components/ui/VideoModal";

export default function YoutubeSection() {
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);

  const videos = [
    {
      title: "Desarmado y mantenimiento de Epson serie L",
      desc: "Guía educativa sobre desarme, limpieza y cuidado preventivo en impresoras de tanque continuo.",
      img: "https://img.youtube.com/vi/OHjdy0eSbd4/hqdefault.jpg",
      embedUrl: "https://www.youtube.com/embed/OHjdy0eSbd4?autoplay=1",
    },
    {
      title: "Cómo diagnosticar errores y atascos de papel",
      desc: "Revisión práctica de sensores, rodillos y mecanismos internos de arrastre.",
      img: "https://img.youtube.com/vi/J4V7T921ZFU/hqdefault.jpg",
      embedUrl: "https://www.youtube.com/embed/J4V7T921ZFU?autoplay=1",
    },
    {
      title: "Limpieza correcta de cabezales de impresión",
      desc: "Buenas prácticas para evitar daños electrónicos al limpiar inyectores tapados.",
      img: "https://img.youtube.com/vi/19qruBMxmlQ/hqdefault.jpg",
      embedUrl: "https://www.youtube.com/embed/19qruBMxmlQ?autoplay=1",
    },
  ];

  return (
    <section className="py-24 bg-white border-t border-gray-100">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-14 gap-6">
          <div className="max-w-2xl">
            <span className="bg-red-50 text-red-700 px-4 py-1.5 text-xs font-black rounded-full uppercase tracking-widest mb-4 inline-block border border-red-200">
              Canal educativo de mantenimiento de impresoras
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mt-1 tracking-tight">
              Aprende antes de reparar
            </h2>
            <p className="text-gray-600 mt-3 font-medium text-base sm:text-lg leading-relaxed">
              Compartimos videos técnicos reales desde nuestro taller para ayudarte a entender
              fallas comunes y cuidar mejor tus equipos.
            </p>
          </div>
          <div>
            <a
              href={SITE_CONFIG.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white px-7 py-3.5 rounded-xl font-extrabold transition-all shadow-lg shadow-red-200 uppercase tracking-wider text-xs sm:text-sm"
            >
              <Youtube size={22} aria-hidden="true" /> Visitar canal en YouTube
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((vid, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveVideoUrl(vid.embedUrl)}
              aria-label={`Reproducir video: ${vid.title}`}
              className="group text-left flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded-3xl"
            >
              <div className="relative w-full rounded-3xl overflow-hidden aspect-video bg-slate-900 mb-5 shadow-lg">
                <Image
                  src={vid.img}
                  alt={vid.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/35 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                  <span className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center text-white shadow-2xl group-hover:scale-110 transition-transform">
                    <Play className="ml-1" size={26} aria-hidden="true" />
                  </span>
                </div>
              </div>
              <h3 className="font-extrabold text-slate-900 text-lg group-hover:text-red-600 transition-colors leading-tight">
                {vid.title}
              </h3>
              <p className="text-sm font-medium text-slate-600 mt-2 leading-relaxed">{vid.desc}</p>
            </button>
          ))}
        </div>
      </div>

      <VideoModal
        isOpen={!!activeVideoUrl}
        onClose={() => setActiveVideoUrl(null)}
        videoUrl={activeVideoUrl || ""}
      />
    </section>
  );
}
