"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { MagnifyingGlass, X } from "@phosphor-icons/react";
import { FaqItem } from "@/components/marketing/faq/faq-item";
import type { FaqGroup } from "@/lib/marketing/faq";

const anchor = (heading: string) => heading.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-");

function searchText(value: string) {
  return value
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function FaqSearch({ groups }: { groups: FaqGroup[] }) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const normalizedQuery = searchText(query);
  const terms = normalizedQuery ? normalizedQuery.split(" ") : [];
  const matches = terms.length
    ? groups
        .map((group) => ({
          ...group,
          items: group.items.filter((item) => {
            const text = searchText(`${group.heading} ${item.q} ${item.a} ${item.link?.label ?? ""}`);
            return terms.every((term) => text.includes(term));
          }),
        }))
        .filter((group) => group.items.length > 0)
    : groups;
  const count = matches.reduce((total, group) => total + group.items.length, 0);

  function clearSearch() {
    setQuery("");
    input.current?.focus();
  }

  return (
    <section id="faq" aria-labelledby="faq-title" className="band section-tight scroll-mt-20">
      <div className="shell grid gap-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-x-20 lg:gap-y-10">
        <div className="lg:col-start-2">
          <h2 id="faq-title" className="ak-display h-lg">Frequently asked questions</h2>
          <div role="search" aria-labelledby="faq-title" className="mt-6">
            <label htmlFor="faq-search" className="field-label">Search the FAQ</label>
            <div className="relative max-w-[38rem]">
              <MagnifyingGlass size={19} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--dim)]" />
              <input
                ref={input}
                id="faq-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Try pricing, reviews, or hosting"
                className="field !pl-11 !pr-14 [&::-webkit-search-cancel-button]:hidden"
              />
              {query ? (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={clearSearch}
                  className="absolute inset-y-0 right-0 inline-flex w-12 items-center justify-center text-[var(--dim)] hover:text-[var(--fg)]"
                >
                  <X size={17} aria-hidden="true" />
                </button>
              ) : null}
            </div>
            <p role="status" className="text-sm text-[var(--dim)] [&:not(:empty)]:mt-3">
              {terms.length ? `${count} ${count === 1 ? "result" : "results"}` : ""}
            </p>
          </div>
        </div>
        {matches.length > 0 ? (
          <>
            <nav aria-label="FAQ sections" className="hidden lg:block">
              <ul className="sticky top-28 grid gap-3 border-l border-[var(--rule)] pl-5">
                {matches.map((group) => (
                  <li key={group.heading}>
                    <a href={`#${anchor(group.heading)}`} className="text-[var(--fg-2)] hover:text-[var(--fg)]">
                      {group.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="grid gap-12 lg:gap-16">
              {matches.map((group, groupIndex) => (
                <section key={group.heading} id={anchor(group.heading)} className="scroll-mt-28">
                  <p className="text-sm text-[var(--dim)]">{group.heading}</p>
                  <div className="mt-3 border-t border-[var(--rule)]">
                    {group.items.map((item, itemIndex) => (
                      <FaqItem key={item.q} question={item.q} defaultOpen={!terms.length && groupIndex === 0 && itemIndex === 0}>
                        <p>{item.a}</p>
                        {item.link ? (
                          <Link href={item.link.href} className="ak-arrow-link mt-4">
                            {item.link.label} <span aria-hidden="true">→</span>
                          </Link>
                        ) : null}
                      </FaqItem>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </>
        ) : (
          <div className="border-t border-[var(--rule)] py-6 lg:col-start-2">
            <h3 className="ak-display h-md">No matching questions</h3>
            <p className="mt-3 text-[var(--fg-2)]">Try a shorter search, or clear it to browse all questions.</p>
            <button type="button" onClick={clearSearch} className="ak-btn ak-btn-ghost mt-5">Clear search</button>
          </div>
        )}
      </div>
    </section>
  );
}
