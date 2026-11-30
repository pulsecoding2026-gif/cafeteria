const detalhes = [
  { termo: "Origem", texto: "Cafés da Serra da Mantiqueira, de pequenos produtores." },
  { termo: "Torra", texto: "Leve, em lotes pequenos, duas vezes por semana." },
  { termo: "Pão", texto: "Fermentação natural, assado aqui todos os dias." },
];

export default function Sobre() {
  return (
    <section id="a-casa" className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-16 md:px-8 md:py-20 lg:grid-cols-12 lg:gap-14">
        <figure className="lg:col-span-5">
          <img
            src="./img/barista-coando.webp"
            alt="Preparo do café coado no balcão do Café Raízes"
            width={1200}
            height={800}
            loading="lazy"
            className="aspect-[3/2] w-full rounded-lg object-cover"
          />
          <figcaption className="mt-3 text-sm text-muted">
            O coado da manhã, preparado no balcão.
          </figcaption>
        </figure>

        <div className="lg:col-span-7 lg:pt-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            A casa
          </p>
          <h2 className="mt-4 text-3xl md:text-[40px]">
            Uma cafeteria pequena, do bairro, que torra o próprio café.
          </h2>
          <p className="mt-5 max-w-[62ch] text-[16px] leading-relaxed text-muted">
            O Café Raízes começou em 2015 numa sala pequena da Rua das Flores,
            com uma máquina usada e um forno emprestado. Dez anos depois, o
            tamanho continua quase o mesmo — e a ideia também: fazer pouca
            coisa, bem feita, todos os dias.
          </p>
          <p className="mt-4 max-w-[62ch] text-[16px] leading-relaxed text-muted">
            Quem passa aqui de manhã encontra o pão saindo do forno e o café
            sendo coado na hora. À tarde, o salão fica mais quieto, bom para
            ler, trabalhar ou só ficar um pouco.
          </p>

          <dl className="mt-8">
            {detalhes.map((d) => (
              <div
                key={d.termo}
                className="grid gap-1 border-t border-line py-4 sm:grid-cols-[140px_1fr] sm:gap-6"
              >
                <dt className="text-sm font-semibold text-ink">{d.termo}</dt>
                <dd className="text-[15px] text-muted">{d.texto}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
