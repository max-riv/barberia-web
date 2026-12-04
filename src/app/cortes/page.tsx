import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { SiteHeader } from "@/components/site-header";
import { BUSINESS_FALLBACK } from "@/lib/business";
import { HAIRCUTS } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Cortes",
  description:
    "Galería de cortes de Charlie's Barbershop. Mira el trabajo del barbero antes de reservar.",
};

const SECTION_PADDING = "px-4 py-14 sm:px-6 sm:py-20 lg:px-8";

export default function CortesPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader businessName={BUSINESS_FALLBACK.name} />

      <main className="flex-1">
        <section className={SECTION_PADDING}>
          <div className="mx-auto w-full max-w-6xl">
            <p className="eyebrow">Galería</p>
            <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h1 className="text-5xl leading-[0.92] uppercase sm:text-6xl">
                Cortes
              </h1>
              <p className="max-w-sm text-sm leading-relaxed text-ink-soft">
                El trabajo del barbero, en fotos. Inspírate antes de reservar tu
                cita.
              </p>
            </div>

            {HAIRCUTS.length === 0 ? (
              <div className="mt-8 rounded-2xl border border-dashed border-line bg-surface/45 px-6 py-14 text-center sm:px-10 sm:py-20">
                <p className="font-display text-3xl leading-tight uppercase sm:text-4xl">
                  Pronto verás aquí los cortes del barbero.
                </p>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
                  Estamos preparando la galería. Mientras tanto, puedes elegir
                  tu horario y reservar sin llamadas.
                </p>
                <Link
                  href="/reservar"
                  className="mt-7 inline-flex min-h-12 items-center justify-center rounded-lg bg-copper px-6 text-sm font-bold text-sand transition-colors active:bg-copper-dark"
                >
                  Reservar cita
                </Link>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {HAIRCUTS.map((haircut, index) => (
                  <figure key={haircut.src}>
                    <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-line bg-panel">
                      <Image
                        src={haircut.src}
                        alt={haircut.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                        loading={index < 2 ? "eager" : "lazy"}
                      />
                    </div>
                    <figcaption className="mt-3">
                      <h2 className="font-sans text-base font-semibold tracking-normal">
                        {haircut.title}
                      </h2>
                      {haircut.description ? (
                        <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                          {haircut.description}
                        </p>
                      ) : null}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
