export default function Footer() {
  return (
    <footer className="border-t border-line bg-[#221a13] text-[#efe5d5]">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-14 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-display text-2xl font-semibold tracking-tight">Café Raízes</p>
          <p className="mt-3 max-w-[36ch] text-sm leading-relaxed text-[#b8ab99]">
            Café de origem e pão de fermentação natural, na Vila Madalena
            desde 2015.
          </p>
        </div>
        <nav aria-label="Links do rodapé">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b8ab99]">Navegação</p>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            <li><a href="#a-casa" className="transition-colors hover:text-white">A casa</a></li>
            <li><a href="#cardapio" className="transition-colors hover:text-white">Cardápio</a></li>
            <li><a href="#localizacao" className="transition-colors hover:text-white">Onde estamos</a></li>
            <li><a href="#contato" className="transition-colors hover:text-white">Contato</a></li>
          </ul>
        </nav>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b8ab99]">Horários</p>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            <li>Segunda a sexta — 7h às 20h</li>
            <li>Sábado — 8h às 21h</li>
            <li>Domingo — 9h às 18h</li>
          </ul>
          <p className="mt-4 text-sm text-[#b8ab99]">Rua das Flores, 142 — São Paulo, SP</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-5 py-5 text-xs text-[#b8ab99] md:px-8">
          <p>© {new Date().getFullYear()} Café Raízes</p>
          <p>Feito com café, pão e paciência.</p>
        </div>
      </div>
    </footer>
  );
}
