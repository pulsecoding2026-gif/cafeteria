import { ArrowUpRight } from "lucide-react";

const horarios = [
  { dia: "Segunda a sexta", horario: "7h – 20h" },
  { dia: "Sábado", horario: "8h – 21h" },
  { dia: "Domingo e feriados", horario: "9h – 18h" },
];

export default function Location() {
  return (
    <section id="localizacao" className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-16 md:px-8 md:py-20 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Onde estamos
          </p>
          <h2 className="mt-4 text-3xl md:text-[40px]">Rua das Flores, 142</h2>
          <p className="mt-4 max-w-[52ch] text-[16px] leading-relaxed text-muted">
            Vila Madalena, São Paulo — SP, CEP 01310-100. A porta é a de
            madeira, com o letreiro pequeno. Se passar direto, volta um
            quarteirão: o cheiro de pão entrega.
          </p>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Rua+das+Flores+142+ Vila+Madalena+S%C3%A3o+Paulo"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-medium text-accent underline underline-offset-4 transition-colors hover:opacity-80"
          >
            Abrir no Google Maps
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>

          <h3 className="mt-10 text-xl">Horários</h3>
          <dl className="mt-4">
            {horarios.map((item) => (
              <div
                key={item.dia}
                className="flex items-baseline justify-between gap-4 border-t border-line py-3.5 last:border-b"
              >
                <dt className="text-[15px] text-ink">{item.dia}</dt>
                <dd className="text-[15px] font-semibold text-ink">{item.horario}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-muted">
            Em feriados, o horário pode mudar — ligue antes de sair de casa.
          </p>
        </div>

        <figure className="lg:col-span-6">
          <img
            src="./img/mesa-janela.webp"
            alt="Mesa junto à janela do Café Raízes, com duas xícaras e um livro"
            width={1200}
            height={800}
            loading="lazy"
            className="aspect-[3/2] w-full rounded-lg object-cover"
          />
          <figcaption className="mt-3 text-sm text-muted">
            A mesa da janela, no fim da tarde.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
