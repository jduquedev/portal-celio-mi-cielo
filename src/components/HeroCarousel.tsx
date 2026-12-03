"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, useEffect, useState, useSyncExternalStore } from "react";
import type { HeroSlide as Slide } from "@/data/site";

/** Tiempo que cada foto queda en pantalla, en milisegundos. */
const SLIDE_MS = 5500;

function subscribeVisibility(callback: () => void) {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

/** true mientras la pestaña está a la vista. */
function usePageVisible() {
  return useSyncExternalStore(
    subscribeVisibility,
    () => document.visibilityState === "visible",
    () => true,
  );
}

type HeroCarouselProps = {
  slides: Slide[];
  /** Temporada de Navidad: controles translúcidos sobre el rojo. */
  festive?: boolean;
  /** Posición y tamaño del bloque de fotos dentro del hero. */
  className?: string;
  /** Avisa qué foto está en pantalla, para que el hero muestre su producto. */
  onSlideChange?: (index: number) => void;
};

/**
 * Fotos de fondo del hero: rotan con un fundido lento y un zoom suave, y se
 * difuminan hacia el color del hero para que el texto se lea sin cajas.
 */
export function HeroCarousel({ slides, festive = false, className, onSlideChange }: HeroCarouselProps) {
  const [{ index, previous }, setSlide] = useState<{ index: number; previous: number | null }>({
    index: 0,
    previous: null,
  });
  const [paused, setPaused] = useState(false);
  const pageVisible = usePageVisible();
  // Con "reducir movimiento" sigue avanzando, pero sin zoom y con un fundido corto.
  // Con la pestaña oculta se detiene, y al volver retoma sola.
  const autoplay = slides.length > 1 && !paused && pageVisible;

  function goTo(next: number) {
    if (next === index) return;
    setSlide({ index: next, previous: index });
    onSlideChange?.(next);
  }

  useEffect(() => {
    if (!autoplay) return;
    const timer = setTimeout(() => {
      const next = (index + 1) % slides.length;
      setSlide({ index: next, previous: index });
      onSlideChange?.(next);
    }, SLIDE_MS);
    return () => clearTimeout(timer);
  }, [autoplay, index, slides.length, onSlideChange]);

  return (
    <div
      role="group"
      aria-roledescription="carrusel"
      aria-label="Fotos de temporada"
      className={`overflow-hidden ${className ?? ""}`}
    >
      {slides.map((slide, i) => {
        const active = i === index;
        const zooming = active || i === previous;
        return (
          <div
            key={slide.src}
            aria-hidden={!active}
            // Cada foto difumina hacia su propio rojo de fondo.
            style={slide.background ? ({ "--hero-rgb": slide.background } as CSSProperties) : undefined}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-[cubic-bezier(0.77,0,0.175,1)] motion-reduce:duration-300 ${
              active ? "opacity-100" : "opacity-0"
            }`}
          >
            {/*
              En escritorio, las fotos normales ocupan el lado derecho; las panorámicas
              (fullBleed) cubren todo el ancho porque ya traen espacio libre para el texto.
            */}
            <div
              className={`absolute inset-0 overflow-hidden ${slide.fullBleed ? "" : festive ? "md:left-[8%]" : "md:left-[30%]"}`}
            >
              {/*
                Panorámica en escritorio: ocupa todo el alto del hero con la proporción
                original de la foto, pegada a la derecha. Si es más ancha que la pantalla,
                se recorta por la izquierda, que en estas fotos es fondo liso.
              */}
              <div
                className={
                  slide.fullBleed
                    ? "absolute inset-0 md:left-auto md:h-full md:w-auto md:aspect-(--photo-ratio)"
                    : "absolute inset-0"
                }
                style={
                  slide.fullBleed
                    ? ({ "--photo-ratio": String(slide.ratio ?? 2.5) } as CSSProperties)
                    : undefined
                }
              >
                <div
                  className={`absolute inset-0 ${slide.fullBleed ? "hero-panorama" : ""} ${
                    festive && !slide.fullBleed ? "hero-photo-soft" : ""
                  } ${zooming ? "hero-zoom" : ""}`}
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    // Ancho real en pantalla: en Navidad la foto ocupa desde el 8 % del hero.
                    sizes={
                      slide.fullBleed
                        ? "(min-width: 768px) 80vw, 100vw"
                        : festive
                          ? "(min-width: 768px) 92vw, 100vw"
                          : "(min-width: 768px) 70vw, 100vw"
                    }
                    // Fotos grandes: calidad más alta para que se vean nítidas.
                    quality={90}
                    preload={i === 0}
                    // Todas cargan desde el inicio para que ningún cambio muestre un hueco
                    // (y la primera es la imagen principal de la página).
                    loading="eager"
                    className={`object-cover ${slide.imageClassName ?? ""}`}
                  />
                </div>
              </div>
              {/* Difuminado hacia el color del hero: abajo en celular, a la izquierda en escritorio. */}
              <div aria-hidden="true" className="hero-fade pointer-events-none absolute -inset-px" />
            </div>
          </div>
        );
      })}

      {/*
        Toda la foto lleva a la página de su producto. Es un solo enlace, siempre el de
        la foto activa, por encima de las fotos y por debajo de los controles. Para
        teclado y lectores de pantalla ya están los enlaces del texto del hero.
      */}
      {slides[index].product.details && (
        <Link
          href={`/productos/${slides[index].product.id}`}
          prefetch
          tabIndex={-1}
          aria-hidden="true"
          className="absolute inset-0"
        />
      )}

      {slides.length > 1 && (
        <div
          className={`absolute right-4 top-4 flex items-center gap-3 rounded-full py-1.5 pl-3 pr-1.5 backdrop-blur-md md:bottom-8 md:right-28 md:top-auto ${
            festive ? "bg-black/20 text-white" : "bg-leaf-deep/45 text-white"
          }`}
        >
          {/* El nombre ya se ve grande en el hero; aquí solo se anuncia al lector de pantalla. */}
          <p className="sr-only" aria-live={autoplay ? "off" : "polite"}>
            {slides[index].title}
          </p>
          <div className="flex items-center gap-1">
            {slides.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Ver ${slide.title}`}
                aria-current={i === index}
                className="flex h-6 items-center justify-center px-0.5 focus-visible:outline-2 focus-visible:outline-lavender"
              >
                <span
                  className={`block h-1.5 rounded-full transition-[width,background-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                    i === index
                      ? `w-5 ${festive ? "bg-white" : "bg-lavender"}`
                      : "w-1.5 bg-white/45"
                  }`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? "Reanudar fotos" : "Pausar fotos"}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-lavender"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-3 w-3">
              {paused ? <path d="M8 5.5v13l10.5-6.5z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
