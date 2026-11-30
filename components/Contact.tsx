import { Phone, Mail, Globe, MessageCircle, Send, MapPin, Clock, Coffee } from "lucide-react";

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
      className="bg-stone-50 px-4 py-20 transition-colors duration-200 dark:bg-stone-950"
    >
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-14 text-center">
          <span className="mb-4 inline-block rounded-full bg-amber-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
            Fale Conosco
          </span>
          <h2 className="mb-3 text-4xl font-bold tracking-tight text-stone-800 dark:text-stone-100">
            Estamos aqui para você
          </h2>
          <p className="mx-auto max-w-xl text-lg leading-relaxed text-stone-500 dark:text-stone-400">
            Seja para reservar uma mesa, tirar dúvidas ou só dizer oi — adoramos ouvir de quem ama um bom café tanto quanto nós.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
          {/* Contact cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <div
                key={label}
                className="group rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition-all duration-200 hover:border-amber-300 hover:shadow-md dark:border-stone-800 dark:bg-stone-900 dark:hover:border-amber-700"
              >
                <div className="mb-2 flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 transition-colors group-hover:bg-amber-200 dark:bg-amber-900/40 dark:group-hover:bg-amber-900/60">
                    <Icon size={18} className="text-amber-700 dark:text-amber-400" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wide text-stone-400 dark:text-stone-500">
                    {label}
                  </span>
                </div>
                {href ? (
                  <a
                    href={href}
                    className="block text-sm font-medium leading-snug text-stone-700 transition-colors hover:text-amber-700 dark:text-stone-200 dark:hover:text-amber-400"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="text-sm font-medium leading-snug text-stone-700 dark:text-stone-200">{value}</p>
                )}
              </div>
            ))}
          </div>

          {/* Welcome card + socials */}
          <div className="relative overflow-hidden rounded-2xl bg-amber-900 p-8 text-white shadow-lg dark:bg-amber-950">
            <div className="absolute -top-10 -right-10 h-44 w-44 rounded-full bg-amber-800 opacity-50 dark:bg-amber-900" />
            <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-amber-950 opacity-40 dark:bg-black/40" />

            <div className="relative z-10">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-800 dark:bg-amber-900">
                <Coffee size={22} className="text-amber-200" />
              </div>
              <h3 className="mb-3 text-2xl font-bold tracking-tight">
                Venha nos visitar!
              </h3>
              <p className="mb-8 text-sm leading-relaxed text-amber-200">
                Nosso espaço foi pensado para que você relaxe, trabalhe ou bata um papo — sempre com um café quentinho nas mãos. Reservas são bem-vindas, mas pode chegar sem avisar também.
              </p>

              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-amber-300">
                  Redes Sociais
                </p>
                <div className="flex items-center gap-3">
                  {socials.map(({ icon: Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-700 bg-amber-800 transition-colors duration-200 hover:border-amber-500 hover:bg-amber-700"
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
