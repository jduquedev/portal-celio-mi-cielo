type DiscountBadgeProps = {
  /** Porcentaje de descuento. Con 0 no se muestra nada. */
  percent: number;
  className?: string;
};

/**
 * Etiqueta "-10%" de la promoción. Blanca con el número en rojo: en rojo se
 * perdería sobre las fotos y el hero de Navidad, que también son rojos.
 */
export function DiscountBadge({ percent, className }: DiscountBadgeProps) {
  if (percent <= 0) return null;
  return (
    <span
      className={`pointer-events-none inline-flex items-center rounded-full bg-white px-2 py-0.5 text-xs font-bold leading-5 text-terciopelo tabular-nums shadow-md [text-shadow:none] sm:px-3.5 sm:py-1 sm:text-lg sm:leading-6 ${className ?? ""}`}
    >
      <span aria-hidden="true">-{percent}%</span>
      <span className="sr-only">{percent} % de descuento</span>
    </span>
  );
}
