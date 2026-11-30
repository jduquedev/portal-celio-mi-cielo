import { WaveLines } from "@/components/Ornaments";
import { SocialIcon } from "@/components/SocialIcon";
import { socialLinks } from "@/data/site";

/**
 * Redes sociales al final de la portada: una tarjeta grande por red, y toda la
 * tarjeta es el enlace. Fondo lila de la marca con las líneas onda en blanco.
 */
export function Social() {
  return (
    <section
      id="redes"
      aria-labelledby="redes-title"
      className="relative scroll-mt-20 overflow-clip bg-lavender text-leaf"
    >
      <WaveLines
        tone="white"
        className="pointer-events-none absolute -right-24 -top-24 hidden w-[34rem] opacity-50 md:block"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 md:py-24">
        <div className="max-w-xl">
          <h2 id="redes-title" className="font-display text-3xl sm:text-5xl">
            Síguenos en redes
          </h2>
          <p className="mt-4 text-base text-leaf-deep">Encuéntranos también en Instagram, TikTok y Facebook.</p>
        </div>

        <ul className="mt-10 grid gap-4 md:grid-cols-3 md:gap-6">
          {socialLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-center gap-4 rounded-[1.75rem] bg-white p-5 shadow-[0_24px_48px_-30px_rgba(52,68,63,0.5)] transition-[background-color,transform] duration-200 hover:bg-lilac active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-leaf md:flex-col md:items-start md:gap-6 md:p-7"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-leaf text-white md:h-16 md:w-16">
                  <SocialIcon id={link.id} className="h-7 w-7 md:h-8 md:w-8" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-xl md:text-2xl">{link.name}</span>
                  <span className="mt-0.5 block text-sm text-muted [overflow-wrap:anywhere]">{link.handle}</span>
                </span>
                <span className="flex shrink-0 items-center gap-1.5 text-sm font-semibold">
                  <span className="hidden underline-offset-4 group-hover:underline md:inline">{link.cta}</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="h-4 w-4">
                    <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
