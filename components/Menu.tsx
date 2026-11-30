import { destaques, menuCategories } from "@/data/menu";

function preco(valor: number) {
  return `R$ ${valor.toFixed(2).replace(".", ",")}`;
}

export default function Menu() {
  return (
    <section id="cardapio" className="border-t border-line">
      <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Cardápio
            </p>
            <h2 className="mt-4 text-3xl md:text-[40px]">O que sai da cozinha</h2>
          </div>
          <p className="max-w-[46ch] text-[15px] leading-relaxed text-muted">
            Preços do balcão. O cardápio muda com a estação — pergunte o que
            saiu do forno hoje.
          </p>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {destaques.map((item) => (
            <figure key={item.name}>
              <img
                src={item.image}
                alt={item.name}
                width={1200}
                height={800}
                loading="lazy"
                className="aspect-[3/2] w-full rounded-lg object-cover"
              />
              <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                <span>
                  <span className="block text-[15px] font-semibold text-ink">{item.name}</span>
                  <span className="block text-sm text-muted">{item.caption}</span>
                </span>
                <span className="shrink-0 text-[15px] font-semibold text-accent">
                  {preco(item.price)}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-14 grid gap-x-16 gap-y-12 lg:grid-cols-2">
          {menuCategories.map((category) => (
            <div key={category.id}>
              <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-3">
                <h3 className="text-2xl">{category.title}</h3>
                <p className="text-right text-sm text-muted">{category.note}</p>
              </div>
              <ul>
                {category.items.map((item) => (
                  <li key={item.id} className="border-b border-line py-5">
                    <div className="flex items-baseline gap-3">
                      <h4 className="text-[16px] font-semibold text-ink">
                        {item.name}
                        {item.note && (
                          <span className="ml-2 rounded-full border border-line px-2 py-0.5 align-middle text-[11px] font-medium uppercase tracking-wide text-muted">
                            {item.note}
                          </span>
                        )}
                      </h4>
                      <span className="menu-leader" aria-hidden="true" />
                      <span className="shrink-0 text-[16px] font-semibold text-accent">
                        {preco(item.price)}
                      </span>
                    </div>
                    <p className="mt-1 max-w-[52ch] text-[15px] leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="rounded-lg border border-line bg-surface p-6 lg:col-span-2">
            <h3 className="text-xl">Antes de pedir</h3>
            <p className="mt-2 max-w-[70ch] text-[15px] leading-relaxed text-muted">
              Avise a gente sobre alergias e restrições — quase tudo pode ser
              adaptado. Leite vegetal sem custo extra, pão sem glúten quando
              tem na fornada do dia. Bolo inteiro para levar: encomende com
              dois dias de antecedência.
            </p>
          </div>
        </div>

        <p className="mt-10 text-sm text-muted">
          Preços sujeitos a alteração sem aviso prévio.
        </p>
      </div>
    </section>
  );
}
