import { Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1600&q=80')",
        }}
      />

      {/* Overlay suave em tons quentes */}
      <div className="absolute inset-0 bg-gradient-to-b from-stone-950/60 via-stone-900/50 to-stone-950/75" />

      {/* Grain texture overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-amber-900/40 border border-amber-700/40 text-amber-300 text-sm font-medium px-4 py-1.5 rounded-full mb-8 backdrop-blur-sm">
          <Coffee size={16} aria-hidden="true" />
          <span>Cafeteria artesanal desde 2015</span>
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl font-bold text-stone-50 tracking-tight leading-tight mb-6">
          Um café que
          <span className="block text-amber-400">
            aquece a alma
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-stone-300 max-w-2xl mx-auto leading-relaxed mb-10">
          Grãos selecionados, receitas artesanais e um ambiente acolhedor para você desacelerar, saborear e se reconectar.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#cardapio">
            <Button
              className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold text-base px-8 py-3 rounded-xl transition-all duration-200 shadow-lg shadow-amber-900/40 hover:shadow-amber-700/50 hover:-translate-y-0.5"
            >
              Ver Cardápio
            </Button>
          </a>
          <a href="#localizacao">
            <Button
              className="bg-white/10 hover:bg-white/20 text-stone-100 font-medium text-base px-8 py-3 rounded-xl border border-white/20 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5"
            >
              Como chegar
            </Button>
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12">
          {[
            { value: "10+", label: "Anos de história" },
            { value: "30+", label: "Itens no cardápio" },
            { value: "4.9★", label: "Avaliação no Google" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-amber-400">{stat.value}</div>
              <div className="text-sm text-stone-400 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-stone-400 animate-bounce">
        <span className="text-xs tracking-widest uppercase">Rolar</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 5v14" />
          <path d="m19 12-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
