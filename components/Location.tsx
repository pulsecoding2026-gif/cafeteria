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
      className="bg-stone-50 px-4 py-20 transition-colors duration-200 dark:bg-stone-950"
    >
      <div className="mx-auto max-w-6xl">
        {/* Cabeçalho */}
        <div className="mb-14 text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-400">
            Nos encontre
          </span>
          <h2 className="text-4xl font-bold tracking-tight text-stone-800 dark:text-stone-100">
            Onde Estamos
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-stone-500 dark:text-stone-400">
            Venha nos visitar e aproveitar um momento especial num lugar acolhedor e cheio de aroma.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-2">
          {/* Coluna de info */}
          <div className="flex flex-col gap-8">
            {/* Endereço */}
            <div className="rounded-2xl border border-stone-200 bg-white p-8 shadow-sm transition-colors duration-200 dark:border-stone-800 dark:bg-stone-900">
              <div className="flex items-start gap-4">
                <div className="mt-1 shrink-0 rounded-xl bg-amber-100 p-3 dark:bg-amber-900/40">
                  <MapPin className="text-amber-700 dark:text-amber-400" size={22} />
                </div>
                <div>
                  <h3 className="mb-2 text-lg font-bold text-stone-800 dark:text-stone-100">Endereço</h3>
                  <p className="leading-relaxed text-stone-600 dark:text-stone-300">
                    Rua das Flores, 142 — Bairro Jardim Sereno<br />
                    São Paulo – SP, CEP 01310-100
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-amber-700 transition-colors hover:text-amber-800 dark:text-amber-400 dark:hover:text-amber-300"
                  >
                    <Navigation size={14} />
                    Ver no Google Maps
                  </a>
                </div>
              </div>
            </div>

            {/* Horários */}
            <div className="rounded-2xl border border-stone-200 bg-white p-8 shadow-sm transition-colors duration-200 dark:border-stone-800 dark:bg-stone-900">
              <div className="flex items-start gap-4">
                <div className="mt-1 shrink-0 rounded-xl bg-amber-100 p-3 dark:bg-amber-900/40">
                  <Clock className="text-amber-700 dark:text-amber-400" size={22} />
                </div>
                <div className="w-full">
                  <h3 className="mb-4 text-lg font-bold text-stone-800 dark:text-stone-100">Horários de Funcionamento</h3>
                  <ul className="flex flex-col gap-3">
                    {horarios.map((item, idx) => (
                      <li
                        key={idx}
                        className={cn(
                          "flex items-center justify-between rounded-xl border px-4 py-2.5 text-sm",
                          idx === 0
                            ? "border-amber-100 bg-amber-50 dark:border-amber-900/50 dark:bg-amber-900/20"
                            : "border-stone-100 bg-stone-50 dark:border-stone-800 dark:bg-stone-950"
                        )}
                      >
                        <span className="font-medium text-stone-600 dark:text-stone-300">{item.dia}</span>
                        <span className="font-bold text-amber-700 dark:text-amber-400">{item.horario}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs text-stone-400 dark:text-stone-500">
                    * Horários podem variar em datas comemorativas.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Mapa / imagem ilustrativa */}
          <div className="relative min-h-[340px] overflow-hidden rounded-2xl border border-stone-200 shadow-sm lg:min-h-0 dark:border-stone-800">
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=900&q=80"
              alt="Interior aconchegante da cafeteria"
              loading="lazy"
              className="h-full w-full object-cover"
              style={{ minHeight: 340 }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-stone-900/10 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <div className="flex items-center gap-3 rounded-xl bg-white/90 px-5 py-4 shadow-lg backdrop-blur-sm dark:bg-stone-900/90">
                <div className="shrink-0 rounded-lg bg-amber-100 p-2 dark:bg-amber-900/40">
                  <MapPin className="text-amber-700 dark:text-amber-400" size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold leading-tight text-stone-800 dark:text-stone-100">Café Raízes</p>
                  <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">Rua das Flores, 142 — São Paulo, SP</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
