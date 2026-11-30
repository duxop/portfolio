import { proof } from '@/content/site';
import { Stat } from '@/components/ui/stat';

/** Four numbers, each true today and mine to publish (PRD FR-5). */
export function ProofStrip() {
  return (
    <section aria-labelledby="proof-h" className="border-y border-divider bg-surface">
      <h2 id="proof-h" className="sr-only">
        In numbers
      </h2>
      <ul className="mx-auto grid max-w-6xl grid-cols-2 px-0 py-4 md:grid-cols-4 md:px-8 md:py-10">
        {proof.map((p) => (
          <Stat key={p.label} {...p} />
        ))}
      </ul>
    </section>
  );
}
