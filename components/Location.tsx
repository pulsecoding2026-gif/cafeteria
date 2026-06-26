import { MapPin, Clock, Navigation } from "lucide-react";
import { cn } from "@/lib/utils";

const horarios = [
  { dia: "Segunda a Sexta", horario: "07h00 – 20h00" },
  { dia: "Sábado", horario: "08h00 – 21h00" },
  { dia: "Domingo e Feriados", horario: "09h00 – 18h00" },
];

export default function Location() {
  return (
    <section
      id="localizacao"
      className="bg-stone-50 py-20 px-4"
    >
      <div className="max-w-6xl mx-auto">
        {/* Cabeçalho */}
        <div className="text-center mb-14">
          <span className="inline-block text-amber-700 text-sm font-semibold tracking-widest uppercase mb-3">
            Nos encontre
          </span>
          <h2 className="text-4xl font-bold text-stone-800 tracking-tight">
            Onde Estamos
          </h2>
          <p className="mt-3 text-stone-500 text-lg max-w-xl mx-auto">
            Venha nos visitar e aproveitar um momento especial num lugar acolhedor e cheio de aroma.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          {/* Coluna de info */}
          <div className="flex flex-col gap-8">
            {/* Endereço */}
            <div className="bg-white rounded-2xl border border-stone-200 p-8 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="bg-amber-100 rounded-xl p-3 mt-1 shrink-0">
                  <MapPin className="text-amber-700" size={22} />
                </div>
                <div>
                  <h3 className="text-stone-800 font-bold text-lg mb-2">Endereço</h3>
                  <p className="text-stone-600 leading-relaxed">
                    Rua das Flores, 142 — Bairro Jardim Sereno<br />
                    São Paulo – SP, CEP 01310-100
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-4 text-amber-700 hover:text-amber-800 font-medium text-sm transition-colors"
                  >
                    <Navigation size={14} />
                    Ver no Google Maps
                  </a>
                </div>
              </div>
            </div>

            {/* Horários */}
            <div className="bg-white rounded-2xl border border-stone-200 p-8 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="bg-amber-100 rounded-xl p-3 mt-1 shrink-0">
                  <Clock className="text-amber-700" size={22} />
                </div>
                <div className="w-full">
                  <h3 className="text-stone-800 font-bold text-lg mb-4">Horários de Funcionamento</h3>
                  <ul className="flex flex-col gap-3">
                    {horarios.map((item, idx) => (
                      <li
                        key={idx}
                        className={cn(
                          "flex justify-between items-center py-2.5 px-4 rounded-xl text-sm",
                          idx === 0
                            ? "bg-amber-50 border border-amber-100"
                            : "bg-stone-50 border border-stone-100"
                        )}
                      >
                        <span className="text-stone-600 font-medium">{item.dia}</span>
                        <span className="text-amber-700 font-bold">{item.horario}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-stone-400 text-xs">
                    * Horários podem variar em datas comemorativas.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Mapa / imagem ilustrativa */}
          <div className="rounded-2xl overflow-hidden border border-stone-200 shadow-sm min-h-[340px] lg:min-h-0 relative">
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=900&q=80"
              alt="Interior aconchegante da cafeteria"
              className="w-full h-full object-cover"
              style={{ minHeight: 340 }}
            />
            {/* Overlay suave + badge de endereço */}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-stone-900/10 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <div className="bg-white/90 backdrop-blur-sm rounded-xl px-5 py-4 flex items-center gap-3 shadow-lg">
                <div className="bg-amber-100 rounded-lg p-2 shrink-0">
                  <MapPin className="text-amber-700" size={18} />
                </div>
                <div>
                  <p className="text-stone-800 font-semibold text-sm leading-tight">Café Aroma da Serra</p>
                  <p className="text-stone-500 text-xs mt-0.5">Rua das Flores, 142 — São Paulo, SP</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
