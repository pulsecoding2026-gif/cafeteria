import { ArrowRight, ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="topo" className="mx-auto max-w-[1240px] px-5 pb-16 pt-10 md:px-8 md:pb-20 md:pt-16">
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6 lg:pt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Cafeteria · São Paulo — desde 2015
          </p>
          <h1 className="mt-5 text-[44px] leading-[1.05] md:text-[64px]">
            Café de origem, torrado aqui, servido sem pressa.
          </h1>
          <p className="mt-6 max-w-[52ch] text-[17px] leading-relaxed text-muted">
            O grão vem da Serra da Mantiqueira e a torra acontece em pequenos
            lotes, a poucos passos do balcão. O pão é de fermentação natural e
            o bolo de banana sai do forno toda manhã.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href="#cardapio"
              className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-3 text-[15px] font-medium text-paper transition-colors duration-150 hover:bg-accent hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              Ver o cardápio
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href="#localizacao"
              className="text-[15px] font-medium text-ink underline decoration-line underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent"
            >
              Como chegar
            </a>
          </div>

          <p className="mt-10 border-t border-line pt-5 text-sm text-muted">
            Segunda a sexta, das 7h às 20h · Sábado, das 8h às 21h ·
            Domingo, das 9h às 18h
          </p>
        </div>

        <figure className="lg:col-span-6">
          <img
            src="./img/interior-salao.webp"
            alt="Salão do Café Raízes pela manhã, com mesas de madeira e luz natural"
            width={1120}
            height={2240}
            className="aspect-[4/5] w-full rounded-lg object-cover"
          />
          <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-sm text-muted">
            <span>O salão, numa manhã de terça.</span>
            <span className="shrink-0">Rua das Flores, 142</span>
          </figcaption>
        </figure>
      </div>

      <div className="mt-14 grid gap-4 border-t border-line pt-6 text-[15px] text-muted sm:grid-cols-3">
        <p>
          <span className="font-medium text-ink">Torra da semana —</span> catuaí
          amarelo, Mantiqueira.
        </p>
        <p>
          <span className="font-medium text-ink">Coado na hora —</span> pergunte o
          grão de hoje no balcão.
        </p>
        <p>
          <span className="font-medium text-ink">Para levar —</span> bolo inteiro
          com dois dias de antecedência.
        </p>
      </div>

      <a
        href="#a-casa"
        className="mt-12 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
      >
        <ArrowDown size={15} aria-hidden="true" />
        Conheça a casa
      </a>
    </section>
  );
}
