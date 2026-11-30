import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { AddToCart } from "@/components/cart/AddToCart";
import { DiscountBadge } from "@/components/DiscountBadge";
import { type CatalogProduct, discountPercent } from "@/data/site";

/** Foto y nombre: enlazan a la página del producto si tiene detalles. */
function ProductLink({ product, children }: { product: CatalogProduct; children: ReactNode }) {
  if (!product.details) return <div className="group">{children}</div>;
  return (
    <Link
      href={`/productos/${product.id}`}
      // Precarga también el contenido del producto (depende del id en la URL).
      prefetch
      className="group block rounded-[1.75rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage"
    >
      {children}
    </Link>
  );
}

/**
 * Tarjeta de producto de Los favoritos y del catálogo de Navidad: foto 4:3 que
 * cambia al pasar el cursor, enlace a su página y selector para agregarlo. Es un
 * <li> de a 2 por fila en celular y de a 3 en escritorio.
 */
export function ProductCard({ product }: { product: CatalogProduct }) {
  return (
    <li className="flex w-[calc(50%-0.5rem)] flex-col sm:w-[calc(50%-1.25rem)] lg:w-[calc(33.333%-1.667rem)]">
      <ProductLink product={product}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-lilac shadow-[0_24px_48px_-30px_rgba(52,68,63,0.5)]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 33vw, 50vw"
            className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none ${product.imagePosition ?? ""}`}
          />
          {/* Al pasar el cursor aparece la segunda foto (fundido). Decorativa: alt vacío. */}
          {product.hoverImage && (
            <Image
              src={product.hoverImage}
              alt=""
              fill
              sizes="(min-width: 1024px) 33vw, 50vw"
              className="object-cover opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
            />
          )}
          <DiscountBadge percent={discountPercent(product)} className="absolute right-2 top-2 sm:right-4 sm:top-4" />
        </div>
        <h3 className="mt-6 mb-1 text-center font-display text-[15px] leading-snug text-leaf sm:text-lg">
          {product.name}
        </h3>
        {product.details && (
          <p className="text-center text-xs font-semibold text-sage-ink underline-offset-4 group-hover:underline">
            Ver detalles
          </p>
        )}
      </ProductLink>
      <div className="mb-3 flex-1" />
      <AddToCart product={product} />
    </li>
  );
}
