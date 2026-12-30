"use client";

import { ArrowUpRight } from "lucide-react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { contributions } from "@/data/contributions";
import { uiCopy } from "@/data/ui";

export function OpenSourceContributions() {
  const { locale } = usePreferences();
  const copy = uiCopy.sections.openSource;

  return (
    <section id="open-source" className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20">
      <SectionHeader
        index={copy.index}
        tag={copy.tag}
        title={copy.title[locale]}
        subtitle={copy.subtitle[locale]}
      />

      <div className="grid gap-px border border-[var(--rule-strong)] bg-[var(--rule)] md:grid-cols-2">
        {contributions.map((item, idx) => (
          <article
            key={item.id}
            className="flex flex-col justify-between bg-[var(--surface)] p-5 transition-colors hover:bg-[var(--bg)] sm:p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-[var(--rule)] pb-2.5 font-mono text-xs text-[var(--ink-muted)]">
                <span>CONTRIB // 0{idx + 1}</span>
                <span className="text-[var(--accent)]">OSS</span>
              </div>

              <h3 className="mt-4 font-serif text-xl font-medium tracking-tight text-[var(--ink)] sm:text-2xl">
                {item.project}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                {item.summary[locale]}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--rule)] pt-4">
              {item.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 border border-[var(--rule)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--rule-strong)] hover:text-[var(--accent)]"
                >
                  <span>{link.label[locale]}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
