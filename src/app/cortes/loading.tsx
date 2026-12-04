import { SiteHeader } from "@/components/site-header";
import { BUSINESS_FALLBACK } from "@/lib/business";

export default function CortesLoading() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader businessName={BUSINESS_FALLBACK.name} />
      <main
        className="mx-auto w-full max-w-6xl flex-1 px-4 pb-16 sm:px-6"
        aria-busy="true"
      >
        <span className="sr-only" role="status">
          Cargando la galería…
        </span>
        <section className="pt-8 pb-7">
          <div className="h-4 w-24 animate-pulse rounded-full bg-panel" />
          <div className="mt-5 h-12 w-48 animate-pulse rounded-lg bg-panel" />
          <div className="mt-4 h-4 w-2/3 animate-pulse rounded bg-panel/80" />
        </section>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((item) => (
            <div
              key={item}
              className="overflow-hidden rounded-xl border border-line bg-surface"
            >
              <div className="aspect-[4/5] animate-pulse bg-panel" />
              <div className="p-3">
                <div className="h-4 w-2/3 animate-pulse rounded bg-panel" />
                <div className="mt-2 h-3 w-full animate-pulse rounded bg-panel/80" />
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
