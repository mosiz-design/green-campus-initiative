"use client";

import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

interface FaqProps {
  items: FaqItem[];
  enableSearch?: boolean;
}

export function Faq({ items, enableSearch = true }: FaqProps) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        (item.category?.toLowerCase().includes(q) ?? false)
    );
  }, [items, query]);

  return (
    <div className="space-y-6">
      {enableSearch && (
        <div className="relative">
          <Input
            type="search"
            placeholder="Search questions..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full"
            aria-label="Search frequently asked questions"
          />
        </div>
      )}
      {filtered.length === 0 ? (
        <p className="text-center text-sm text-muted-foreground">
          No questions match your search.
        </p>
      ) : (
        <Accordion defaultValue={["item-0"]} className="w-full">
          {filtered.map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-border/60">
              <AccordionTrigger className="text-left font-heading text-base font-medium hover:no-underline md:text-lg">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}
    </div>
  );
}
