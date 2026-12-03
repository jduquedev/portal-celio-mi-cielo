import { Star, WaveLines } from "@/components/Ornaments";
import { ProductCard } from "@/components/ProductCard";
import { type CatalogProduct, christmasDiscount } from "@/data/site";

type ChristmasProductsProps = {
  products: CatalogProduct[];
};

/**
 * Vitrina de temporada, estilo pastelería de lujo: fondo crema, mucho aire y fotos
 * grandes y limpias. Textos y botones en verde oscuro, estrellas en dorado y las
 * líneas onda de la marca asomando por las esquinas.
 */
export function ChristmasProducts({ products }: ChristmasProductsProps) {
  return (
    <section id="navidad" aria-labelledby="navidad-title" className="relative scroll-mt-24 overflow-clip bg-crema text-leaf">
      <WaveLines phrase="sabores que conectan" className="pointer-events-none absolute -right-24 -top-16 hidden w-[34rem] opacity-70 md:block" />
      <WaveLines className="pointer-events-none absolute -bottom-20 -left-28 hidden w-[30rem] -scale-x-100 opacity-60 md:block" />

      <div className="relative mx-auto w-full max-w-6xl px-4 pb-24 pt-14 sm:px-6 md:pb-32 md:pt-16">
        <div className="mx-auto max-w-xl text-center">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-leaf">
            <Star className="h-3 w-3 text-dorado" />
            Temporada de Navidad
            <Star className="h-3 w-3 text-dorado" />
          </p>
          <h2 id="navidad-title" className="mt-5 font-display text-3xl text-leaf sm:text-5xl">
            Para tu mesa de Navidad
          </h2>
          <p className="mt-4 text-base text-leaf-deep/80">
            Los sabores de diciembre, listos para compartir en familia.
          </p>
          {christmasDiscount > 0 && (
            <p className="mt-6 inline-block text-balance rounded-3xl bg-terciopelo px-6 py-3 font-display text-lg leading-snug text-white sm:text-xl">
              {christmasDiscount} % de descuento en todo el catálogo de Navidad
            </p>
          )}
        </div>

        {/*
          Flex en vez de grid para que la última fila, si queda incompleta, se centre.
          De a 3 en escritorio, con bastante espacio entre productos.
        */}
        <ul className="mt-16 flex flex-wrap justify-center gap-x-4 gap-y-16 sm:gap-x-10">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ul>
      </div>
    </section>
  );
}
