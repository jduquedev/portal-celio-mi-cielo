import { ProductCard } from "@/components/ProductCard";
import type { CatalogProduct } from "@/data/site";

type ProductsProps = {
  id?: string;
  title: string;
  intro?: string;
  products: CatalogProduct[];
  className?: string;
};

/** Vitrina de productos, con las mismas tarjetas del catálogo de Navidad. */
export function Products({ id, title, intro, products, className }: ProductsProps) {
  return (
    <section id={id} className={`scroll-mt-24 ${className ?? ""}`}>
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <div className="max-w-xl">
          <h2 className="font-display text-3xl text-leaf sm:text-4xl">{title}</h2>
          {intro && <p className="mt-3 text-base text-muted">{intro}</p>}
        </div>

        {/* Flex en vez de grid para que la última fila, si queda incompleta, se centre. */}
        <ul className="mt-12 flex flex-wrap justify-center gap-x-4 gap-y-14 sm:gap-x-10">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ul>
      </div>
    </section>
  );
}
