import Image from "next/image";
import { SocialIcon } from "@/components/SocialIcon";
import { sealLogo, socialLinks } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-leaf-deep text-cream">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-4 py-10 sm:px-6">
        <Image
          src={sealLogo.src}
          alt="Celio Mi Cielo Repostería"
          width={sealLogo.width}
          height={sealLogo.height}
          sizes="96px"
          className="h-auto w-24"
        />
        <p className="text-sm text-cream/70">Domicilios y atención a empresas</p>
        <ul className="flex flex-wrap gap-2 text-sm font-semibold">
          {socialLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-4 transition-colors hover:bg-lavender hover:text-leaf-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender"
              >
                <SocialIcon id={link.id} className="h-5 w-5" />
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="border-t border-cream/10 px-4 py-5 text-center text-xs text-cream/50">
        Celio Mi Cielo. Todos los derechos reservados.
      </p>
    </footer>
  );
}
