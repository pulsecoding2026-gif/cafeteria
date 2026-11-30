import { Camera, Mail, MessageCircle, Phone } from "lucide-react";

const linhas = [
  { Icon: Phone, rotulo: "Telefone", valor: "(11) 98765-4321", href: "tel:+5511987654321" },
  { Icon: MessageCircle, rotulo: "WhatsApp", valor: "(11) 98765-4321", href: "https://wa.me/5511987654321" },
  { Icon: Mail, rotulo: "E-mail", valor: "ola@caferaizes.com.br", href: "mailto:ola@caferaizes.com.br" },
  { Icon: Camera, rotulo: "Instagram", valor: "@caferaizes", href: "https://instagram.com/caferaizes" },
];

export default function Contact() {
  return (
    <section id="contato" className="border-t border-line">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-16 md:px-8 md:py-20 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Contato
          </p>
          <h2 className="mt-4 text-3xl md:text-[40px]">Fale com a gente</h2>
          <p className="mt-4 max-w-[48ch] text-[16px] leading-relaxed text-muted">
            Para encomendas, mesas para grupos ou só para dizer o que achou do
            café: o telefone do balcão atende durante o horário de
            funcionamento.
          </p>
        </div>

        <ul className="lg:col-span-7">
          {linhas.map(({ Icon, rotulo, valor, href }) => (
            <li key={rotulo} className="border-t border-line py-5 first:border-t-0 first:pt-0 last:border-b lg:first:pt-0">
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group flex items-center gap-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line text-muted transition-colors duration-150 group-hover:border-accent group-hover:text-accent">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <span className="w-24 shrink-0 text-sm text-muted">{rotulo}</span>
                <span className="text-[15px] font-medium text-ink transition-colors duration-150 group-hover:text-accent">
                  {valor}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
