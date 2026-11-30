import { CakeSlice, Coffee, Croissant } from "lucide-react";
import { menuCategories } from "@/data/menu";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const categoryIcons: Record<string, typeof Coffee> = {
  cafes: Coffee,
  doces: CakeSlice,
  salgados: Croissant,
};

export default function Menu() {
  return (
    <section id="cardapio" className="bg-stone-50 py-20 transition-colors duration-200 dark:bg-stone-950">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-14 text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-400">
            Nosso Cardápio
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-stone-800 dark:text-stone-100">
            Feito com carinho, servido com amor
          </h2>
          <p className="mx-auto max-w-xl text-lg text-stone-500 dark:text-stone-400">
            Cada item é preparado artesanalmente com ingredientes selecionados para você.
          </p>
          <div className="mt-6 flex justify-center">
            <span className="block h-1 w-16 rounded-full bg-amber-400" />
          </div>
        </div>

        {/* Categories */}
        <div className="space-y-14">
          {menuCategories.map((category) => {
            const Icon = categoryIcons[category.id] ?? Coffee;
            return (
              <div key={category.id}>
                {/* Category Title */}
                <div className="mb-8 flex items-center gap-3">
                  <h3 className="text-2xl font-bold tracking-tight text-stone-700 dark:text-stone-100">
                    {category.title}
                  </h3>
                  <div className="h-px flex-1 bg-amber-200 dark:bg-amber-900/60" />
                </div>

                {/* Items Grid */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {category.items.map((item) => (
                    <Card
                      key={item.id}
                      className={cn(
                        "group relative rounded-2xl border border-stone-200 bg-white p-6",
                        "shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md",
                        "dark:border-stone-800 dark:bg-stone-900 dark:shadow-none dark:hover:border-stone-700"
                      )}
                    >
                      {/* Icon badge */}
                      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl border border-amber-100 bg-amber-50 transition-colors duration-300 group-hover:bg-amber-100 dark:border-amber-900/50 dark:bg-amber-900/30 dark:group-hover:bg-amber-900/50">
                        <Icon size={26} className="text-amber-700 dark:text-amber-400" aria-hidden="true" />
                      </div>

                      {/* Content */}
                      <div className="flex flex-col gap-2">
                        <h4 className="text-lg font-bold leading-snug text-stone-800 dark:text-stone-100">
                          {item.name}
                        </h4>
                        <p className="flex-1 text-sm leading-relaxed text-stone-500 dark:text-stone-400">
                          {item.description}
                        </p>
                      </div>

                      {/* Price */}
                      <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4 dark:border-stone-800">
                        <span className="text-xs font-medium uppercase tracking-wider text-stone-400 dark:text-stone-500">
                          A partir de
                        </span>
                        <span className="text-xl font-extrabold text-amber-700 dark:text-amber-400">
                          R$ {item.price.toFixed(2).replace(".", ",")}
                        </span>
                      </div>

                      {/* Hover accent line */}
                      <div className="absolute bottom-0 left-0 h-1 w-0 rounded-b-2xl bg-amber-400 transition-all duration-500 group-hover:w-full" />
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom note */}
        <p className="mt-14 text-center text-sm text-stone-400 dark:text-stone-500">
          Preços sujeitos a alteração sem aviso prévio · Peça ao garçom sobre opções sazonais
        </p>
      </div>
    </section>
  );
}
