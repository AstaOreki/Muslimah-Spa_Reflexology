import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ReserveForm from "@/components/ReserveForm";
import GeometricPattern from "@/components/GeometricPattern";
import { IconLeaf } from "@/components/icons";

export const metadata: Metadata = {
  title: "Reserve Your Visit — [Your Spa Name]",
  description:
    "Book a treatment or membership package — send your preferred details straight to us on WhatsApp.",
};

function firstValue(v: string | string[] | undefined) {
  return Array.isArray(v) ? v[0] : v ?? "";
}

export default async function ReservePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-stone-950 py-20 text-plaster-50 sm:py-28">
          <GeometricPattern
            className="absolute inset-0 h-full w-full text-gold-400 opacity-[0.07]"
            size={56}
          />
          <span className="pattern-shimmer absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto max-w-3xl px-6 text-center sm:px-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-ember-400/40 bg-ember-500/10 px-4 py-1.5">
              <IconLeaf className="h-3.5 w-3.5 text-ember-300" />
              <span className="plaque text-[0.65rem] text-ember-200">
                Reserve
              </span>
            </div>
            <h1 className="text-4xl font-normal sm:text-5xl">
              Reserve Your Visit
            </h1>
            <p className="mx-auto mt-5 max-w-md text-[1.05rem] leading-relaxed text-mist-dark">
              Tell us what you have in mind and we&apos;ll confirm your
              appointment directly with you on WhatsApp.
            </p>
          </div>
        </section>

        <section className="bg-plaster-50 py-20 sm:py-24">
          <div className="mx-auto max-w-3xl px-6 sm:px-10">
            <div className="rounded-3xl border border-plaster-line bg-plaster-50 p-8 shadow-[0_18px_40px_-24px_rgba(34,26,20,0.25)] sm:p-12">
              <ReserveForm
                initialTreatment={firstValue(params.treatment)}
                initialPackage={firstValue(params.package)}
              />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
