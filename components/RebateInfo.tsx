import { PROVINCIAL, REBATES, verifiedOnText, type Rebate } from "@/lib/rebates";

export const MECHANICAL_NOTE =
  "Sump pumps, battery backup systems, backwater valves and related components are mechanical devices that may fail. Proper maintenance and regular testing are recommended. Installation does not guarantee protection against flooding or water damage.";

function Program({ r }: { r: Rebate }) {
  return (
    <article className="stamp-card p-6 md:p-7">
      <h3 className="font-display text-xl text-primary">{r.city ? `${r.city}: ` : ""}{r.name}</h3>
      <dl className="mt-3 space-y-3 text-foreground/80">
        {([["Maximum", r.limit], ["What it covers", r.covers], ["Who can apply", r.eligibility], ["How it works", r.process]] as const).map(([k, v]) => (
          <div key={k}><dt className="font-semibold text-foreground">{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
      <ul className="mt-4 space-y-1">
        {r.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline underline-offset-4">{s.label}</a></li>)}
      </ul>
    </article>
  );
}

export default function RebateInfo({ citySlug, provincial = false }: { citySlug?: string; provincial?: boolean }) {
  const list = citySlug ? REBATES.filter((r) => r.citySlug === citySlug) : REBATES;
  if (!list.length) return null;
  return (
    <div className="space-y-5">
      {list.map((r) => <Program key={r.id} r={r} />)}
      {provincial && <Program r={PROVINCIAL} />}
      <p className="text-sm text-foreground/75">Last checked against the official pages on {verifiedOnText}. Cities can change, pause or close a program at any time, and only the City decides who qualifies. Confirm with them before you hire anyone or start work.</p>
    </div>
  );
}
