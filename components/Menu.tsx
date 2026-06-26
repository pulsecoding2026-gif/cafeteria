import { menuCategories } from "@/data/menu";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function Menu() {
  return (
    <section id="cardapio" className="py-20 bg-stone-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-amber-700 text-sm font-semibold tracking-widest uppercase mb-3">
            Nosso Cardápio
          </span>
          <h2 className="text-4xl font-bold text-stone-800 tracking-tight mb-4">
            Feito com carinho, servido com amor
          </h2>
          <p className="text-stone-500 text-lg max-w-xl mx-auto">
            Cada item é preparado artesanalmente com ingredientes selecionados para você.
          </p>
          <div className="mt-6 flex justify-center">
            <span className="block w-16 h-1 rounded-full bg-amber-400" />
          </div>
        </div>

        {/* Categories */}
        <div className="space-y-14">
          {menuCategories.map((category) => (
            <div key={category.id}>
              {/* Category Title */}
              <div className="flex items-center gap-3 mb-8">
                <h3 className="text-2xl font-bold text-stone-700 tracking-tight">
                  {category.title}
                </h3>
                <div className="flex-1 h-px bg-amber-200" />
              </div>

              {/* Items Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.items.map((item) => (
                  <Card
                    key={item.id}
                    className={cn(
                      "group relative bg-white border border-stone-200 rounded-2xl p-6",
                      "shadow-sm hover:shadow-md hover:-translate-y-1",
                      "transition-all duration-300 cursor-default"
                    )}
                  >
                    {/* Emoji badge */}
                    <div className="w-14 h-14 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-3xl mb-5 group-hover:bg-amber-100 transition-colors duration-300">
                      {item.emoji}
                    </div>

                    {/* Content */}
                    <div className="flex flex-col gap-2">
                      <h4 className="text-lg font-bold text-stone-800 leading-snug">
                        {item.name}
                      </h4>
                      <p className="text-stone-500 text-sm leading-relaxed flex-1">
                        {item.description}
                      </p>
                    </div>

                    {/* Price */}
                    <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between">
                      <span className="text-xs text-stone-400 uppercase tracking-wider font-medium">
                        A partir de
                      </span>
                      <span className="text-xl font-extrabold text-amber-700">
                        R$ {item.price.toFixed(2).replace(".", ",")}
                      </span>
                    </div>

                    {/* Hover accent line */}
                    <div className="absolute bottom-0 left-0 w-0 h-1 bg-amber-400 rounded-b-2xl group-hover:w-full transition-all duration-500" />
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center text-stone-400 text-sm mt-14">
          ✦ Preços sujeitos a alteração sem aviso prévio · Peça ao garçom sobre opções sazonais ✦
        </p>
      </div>
    </section>
  );
}