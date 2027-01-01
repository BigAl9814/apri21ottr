import { ChevronDown } from "lucide-react";
import { FAQS } from "@/lib/site";

/** Native <details>, so every answer is in the HTML and works without JavaScript. */
export default function FAQ() {
  return (
    <section className="container py-20 md:py-24">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <p className="font-script text-2xl text-accent">Got questions?</p>
        <h2 className="font-display text-4xl md:text-5xl text-primary mt-1">Here are the answers</h2>
        <p className="text-foreground/75 mt-4">The most common things Niagara homeowners and businesses ask us.</p>
      </div>
      <div className="max-w-3xl mx-auto stamp-card px-6 md:px-8 divide-y divide-foreground/10">
        {FAQS.map((item) => (
          <details key={item.q} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-lg text-primary [&::-webkit-details-marker]:hidden">
              {item.q}
              <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="pb-5 text-foreground/80 leading-relaxed">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
