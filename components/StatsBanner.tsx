import { ISSUES_STATS } from "@/lib/constants";
import { ShimmerLine } from "@/components/ui/ShimmerLine";

export default function StatsBanner() {
  return (
    <div className="px-4 sm:px-6 lg:px-8 mb-8 sm:mb-12">
      <div className="relative overflow-hidden bg-(--color-bg-secondary) rounded-4xl max-w-4xl mx-auto">
        {/* Top + bottom edge shimmer */}
        <ShimmerLine className="absolute inset-x-0 top-0" />
        <ShimmerLine variant="soft" className="absolute inset-x-0 bottom-0" />

        {/* Centre radial glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_70%_100%_at_50%_50%,rgba(122,90,230,0.16)_0%,transparent_70%)]"
        />

        {/* Subtle horizontal grain line */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-linear-to-r from-transparent via-white/5 to-transparent"
        />

        <div className="relative px-6 py-12 sm:py-14">
          <dl className="flex flex-col items-center gap-10 sm:flex-row sm:items-stretch sm:divide-x sm:divide-white/[0.07]">
            {ISSUES_STATS.map((s, i) => (
              <div
                key={s.label}
                className="flex flex-1 flex-col items-center gap-2 sm:px-6 lg:px-12"
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                {/* Accent dot above number */}
                <span
                  aria-hidden
                  className="mb-1 h-1 w-6 rounded-full bg-linear-to-r from-(--color-accent) to-(--color-cta) opacity-60"
                />

                <dt className="text-5xl font-bold tracking-tight sm:text-6xl bg-linear-to-r from-(--color-accent) via-[#c084fc] to-(--color-cta) bg-clip-text text-transparent">
                  {s.value}
                </dt>
                <dd className="text-sm font-medium tracking-wide text-(--color-text-tertiary) uppercase">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
