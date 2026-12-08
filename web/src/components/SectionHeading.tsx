import { Reveal } from "./Reveal";

export function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-star">
        <span aria-hidden className="h-px w-8 bg-star/60" />
        {label}
      </p>
      <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
    </Reveal>
  );
}
