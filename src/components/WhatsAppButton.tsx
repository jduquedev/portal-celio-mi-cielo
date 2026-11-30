"use client";

import { useEffect, useId, useRef, useState } from "react";
import { sedes, whatsappLink } from "@/data/site";

const message = "Hola Celio mi Cielo! Quisiera hacer un pedido.";

/**
 * Botón flotante de WhatsApp: pregunta con qué sede quiere hablar el cliente y abre
 * el chat de esa sede. Se cierra al elegir, al tocar afuera o con Escape.
 */
export function WhatsAppButton() {
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const titleId = useId();

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (!container.current?.contains(event.target as Node)) setOpen(false);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    // Abierto queda por encima del botón del carrito y del aviso de "agregado".
    <div ref={container} className={`fixed bottom-5 right-5 ${open ? "z-[45]" : "z-20"}`}>
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Cerrar opciones de WhatsApp" : "Escribir por WhatsApp"}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-leaf text-lavender shadow-lg transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
      >
        {open ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="h-6 w-6">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        ) : (
          <WhatsAppIcon className="h-7 w-7" />
        )}
      </button>

      {open && (
        <div
          id={panelId}
          role="group"
          aria-labelledby={titleId}
          className="absolute bottom-full right-0 mb-3 w-72 max-w-[calc(100vw-2.5rem)] origin-bottom-right rounded-3xl bg-white p-4 text-leaf shadow-[0_18px_50px_-12px_rgba(52,68,63,0.45)] ring-1 ring-leaf/10 transition-[opacity,scale] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] starting:scale-95 starting:opacity-0 motion-reduce:transition-none"
        >
          <p id={titleId} className="px-1 font-display text-lg leading-snug">
            ¿Con cuál sede deseas comunicarte?
          </p>
          <ul className="mt-3 grid gap-2">
            {sedes.map((sede) => (
              <li key={sede.name}>
                <a
                  href={whatsappLink(message, sede.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-2xl bg-lilac px-4 py-3 transition-[background-color,transform] hover:bg-lavender/60 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-sage"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0 text-sage-ink" />
                  <span>
                    <span className="block text-sm font-semibold">{sede.name}</span>
                    <span className="block text-xs text-muted">{sede.place}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.6-1.2.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s1 2.6 1.1 2.7c.1.2 1.9 2.9 4.6 4 1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" />
    </svg>
  );
}
