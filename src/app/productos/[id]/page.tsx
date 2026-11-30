import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AddToCart } from "@/components/cart/AddToCart";
import { Flower, Star } from "@/components/Ornaments";
import { ProductGallery } from "@/components/ProductGallery";
import {
  type CatalogProduct,
  type ProductPhoto,
  christmasSeason,
  discountPercent,
  finalPrice,
  findProduct,
  formatPrice,
  products,
  sedes,
} from "@/data/site";

type DetailedProduct = CatalogProduct & { details: NonNullable<CatalogProduct["details"]> };

/**
 * Tienen página los productos con `details` en site.ts. Los de Navidad, solo en
 * temporada: al apagar `christmasSeason` no se pueden ver ni pedir.
 */
function hasPage(product: CatalogProduct | undefined): product is DetailedProduct {
  return Boolean(product?.details) && (product?.category !== "navidad" || christmasSeason);
}

/** Fotos de la galería: las propias del producto o, si no tiene, la entera y su porción. */
function galleryPhotos(product: DetailedProduct): ProductPhoto[] {
  if (product.details.photos) return product.details.photos;
  return [
    { src: product.image, alt: product.name, label: product.category === "tortas" ? "Torta entera" : "Foto" },
    ...(product.hoverImage
      ? [{ src: product.hoverImage, alt: `Porción de ${product.name}`, label: "Por dentro" }]
      : []),
  ];
}

export function generateStaticParams() {
  return products.filter(hasPage).map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: PageProps<"/productos/[id]">): Promise<Metadata> {
  const { id } = await params;
  const product = findProduct(id);
  if (!hasPage(product)) return {};
  return {
    title: `${product.name} | Celio Mi Cielo Repostería`,
    description: product.details.intro,
  };
}

/**
 * El contenido depende del id de la URL, así que va dentro de <Suspense>: la página
 * abre al instante con un esqueleto y el producto aparece enseguida (las tarjetas de
 * la portada lo precargan con prefetch).
 */
export default function ProductPage({ params }: PageProps<"/productos/[id]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

function ProductSkeleton() {
  return (
    <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 pb-20 pt-20 sm:px-6 md:grid-cols-[1.15fr_1fr] md:gap-14 md:pt-24">
      <div className="aspect-[4/3] animate-pulse rounded-[2rem] bg-lilac motion-reduce:animate-none" />
      <div className="grid content-start gap-4">
        <div className="h-12 w-3/4 animate-pulse rounded-2xl bg-lilac motion-reduce:animate-none" />
        <div className="h-24 animate-pulse rounded-2xl bg-lilac motion-reduce:animate-none" />
      </div>
    </div>
  );
}

async function ProductContent({ params }: Pick<PageProps<"/productos/[id]">, "params">) {
  const { id } = await params;
  const product = findProduct(id);
  if (!hasPage(product)) notFound();

  const { details, sizes } = product;
  const christmas = product.category === "navidad";
  const cheapest = sizes.reduce((a, b) => (b.price < a.price ? b : a));
  const from = finalPrice(product, cheapest);
  // "Desde" solo cuando el precio cambia según la opción.
  const priceVaries = sizes.some((size) => size.price > cheapest.price);
  const discount = discountPercent(product);

  return (
    <div className="bg-cream">
      <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-8 sm:px-6 md:pb-28 md:pt-12">
        <Link
          href={christmas ? "/#navidad" : "/#productos"}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-sage-ink hover:underline"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="h-4 w-4">
            <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {christmas ? "Volver al catálogo de Navidad" : "Volver a los favoritos"}
        </Link>

        <div className="mt-8 grid gap-10 md:grid-cols-[1.15fr_1fr] md:items-start md:gap-14">
          {/* Fotos del producto, con visor para verlas de cerca. */}
          <ProductGallery key={product.id} photos={galleryPhotos(product)} discount={discount} />

          {/* Información y compra. */}
          <div className="md:sticky md:top-28">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-sage-ink">
              {christmas ? <Star className="h-4 w-4 text-dorado" /> : <Flower className="h-5 w-5" />}
              {christmas
                ? "Edición Navidad"
                : product.category === "tortas"
                  ? "Torta de la casa"
                  : "Postre de la casa"}
            </p>
            <h1 className="mt-4 font-display text-4xl leading-tight text-leaf sm:text-5xl">{product.name}</h1>
            <p className="mt-2 text-sm text-muted">
              {priceVaries && "Desde "}
              {discount > 0 && (
                <>
                  <del>
                    <span className="sr-only">Precio anterior: </span>
                    {formatPrice(cheapest.price)}
                  </del>{" "}
                </>
              )}
              <span className={discount > 0 ? "text-base font-semibold text-terciopelo" : undefined}>
                {discount > 0 && <span className="sr-only">Precio con descuento: </span>}
                {formatPrice(from)}
              </span>
            </p>
            <p className="mt-6 text-base leading-7 text-ink">{details.intro}</p>

            <ul className="mt-6 grid gap-3">
              {details.highlights.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-ink">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lavender" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-3xl bg-lilac p-5">
              {/* Con una sola opción no hay nada que escoger: solo precio y botón. */}
              {sizes.length > 1 && (
                <p className="mb-3 text-sm font-semibold text-leaf">{details.question ?? "¿Qué tamaño quieres?"}</p>
              )}
              <AddToCart product={product} wide />
            </div>

            <p className="mt-6 text-sm leading-6 text-muted">
              Pide con al menos 2 días de anticipación. Puedes recoger tu pedido en{" "}
              {sedes.map((sede) => sede.name).join(" o ")}, o te lo llevamos a domicilio.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
