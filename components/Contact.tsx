import { Phone, Mail, Globe, MessageCircle, Send, MapPin, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const contactInfo = [
  {
    icon: Phone,
    label: "Telefone",
    value: "(11) 98765-4321",
    href: "tel:+5511987654321",
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "ola@caferaizes.com.br",
    href: "mailto:ola@caferaizes.com.br",
  },
  {
    icon: MapPin,
    label: "Endereço",
    value: "Rua das Flores, 142 — Vila Madalena, SP",
    href: "#localizacao",
  },
  {
    icon: Clock,
    label: "Horário",
    value: "Seg–Sex: 7h às 20h | Sáb–Dom: 8h às 18h",
    href: null,
  },
];

const socials = [
  { icon: MessageCircle, label: "WhatsApp", href: "#" },
  { icon: Send, label: "Telegram", href: "#" },
  { icon: Globe, label: "Website", href: "#" },
];

export default function Contact() {
  return (
    <section
      id="contato"
      className="bg-stone-50 py-20 px-4"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-amber-100 text-amber-700 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
            Fale Conosco
          </span>
          <h2 className="text-4xl font-bold text-stone-800 tracking-tight mb-3">
            Estamos aqui para você ☕
          </h2>
          <p className="text-stone-500 text-lg max-w-xl mx-auto leading-relaxed">
            Seja para reservar uma mesa, tirar dúvidas ou só dizer oi — adoramos ouvir de quem ama um bom café tanto quanto nós.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Contact cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <div
                key={label}
                className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-amber-300 transition-all duration-200 group"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center shrink-0 group-hover:bg-amber-200 transition-colors">
                    <Icon size={18} className="text-amber-700" />
                  </div>
                  <span className="text-xs font-semibold text-stone-400 uppercase tracking-wide">
                    {label}
                  </span>
                </div>
                {href ? (
                  <a
                    href={href}
                    className="text-stone-700 font-medium text-sm leading-snug hover:text-amber-700 transition-colors block"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="text-stone-700 font-medium text-sm leading-snug">{value}</p>
                )}
              </div>
            ))}
          </div>

          {/* Welcome card + socials */}
          <div className="bg-amber-900 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
            {/* decorative circle */}
            <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-amber-800 opacity-50" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-amber-950 opacity-40" />

            <div className="relative z-10">
              <div className="text-4xl mb-4">🌿</div>
              <h3 className="text-2xl font-bold mb-3 tracking-tight">
                Venha nos visitar!
              </h3>
              <p className="text-amber-200 leading-relaxed text-sm mb-8">
                Nosso espaço foi pensado para que você relaxe, trabalhe ou bata um papo — sempre com um café quentinho nas mãos. Reservas são bem-vindas, mas pode chegar sem avisar também.
              </p>

              <div>
                <p className="text-amber-300 text-xs font-semibold uppercase tracking-widest mb-3">
                  Redes Sociais
                </p>
                <div className="flex items-center gap-3">
                  {socials.map(({ icon: Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className="w-10 h-10 rounded-xl bg-amber-800 hover:bg-amber-700 flex items-center justify-center transition-colors duration-200 border border-amber-700 hover:border-amber-500"
                    >
                      <Icon size={18} className="text-amber-100" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
