import Link from "next/link";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export default function PolicyPage({ title, intro, sections }: { title: string; intro: string; sections: { h: string; p: string[] }[] }) {
  return (
    <article className="container max-w-3xl py-12 md:py-16">
      <h1 className="font-display text-4xl md:text-5xl text-primary">{title}</h1>
      <p className="mt-5 text-lg text-foreground/85">{intro}</p>
      {sections.map((s) => (
        <section key={s.h} className="mt-9">
          <h2 className="font-display text-2xl text-primary">{s.h}</h2>
          {s.p.map((t) => <p key={t} className="mt-2 text-foreground/85 leading-relaxed">{t}</p>)}
        </section>
      ))}
      <p className="mt-10 text-foreground/85">Questions? Call <a href={`tel:${PHONE_TEL}`} className="font-semibold underline">{PHONE_DISPLAY}</a>, email <a href={`mailto:${EMAIL}`} className="font-semibold underline">{EMAIL}</a>, or see our <Link href="/pricing" className="font-semibold underline">starting prices</Link>.</p>
    </article>
  );
}
