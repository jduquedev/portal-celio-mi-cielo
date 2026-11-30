import type { SocialLink } from "@/data/site";

/** Ícono de cada red, en el color del texto. Decorativo: el nombre va al lado. */
export function SocialIcon({ id, className }: { id: SocialLink["id"]; className?: string }) {
  if (id === "instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className={className}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      {id === "tiktok" ? (
        <path d="M16 2c.3 2.6 1.8 4.3 4.5 4.6v3.3c-1.700 0-3.200-.5-4.500-1.400v6.700a6.300 6.300 0 1 1-6.300-6.300c.4 0 .7 0 1 .1v3.500a2.900 2.900 0 1 0 1.900 2.700V2H16z" />
      ) : (
        <path d="M14 22v-8.500h2.900l.5-3.500H14V7.800c0-1 .5-1.900 2-1.900h1.600V2.900S16.200 2.600 14.800 2.600c-2.900 0-4.700 1.700-4.700 4.900V10H7v3.500h3.100V22H14z" />
      )}
    </svg>
  );
}
