"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useId, useState } from "react";
import type { FaqItem } from "@/lib/faq/data";

/**
 * FAQのアコーディオン。`role="region"`＋`aria-expanded`/`aria-controls`のパターンで実装する
 * （③FORGE・④はる法律事務所・⑦TOKIで確立したFAQアコーディオンのARIAパターンを踏襲）。
 * 質問見出しはh2（ページに他のh2が存在しないため。⑦TOKI Phase 5で発見した
 * 見出し順序スキップの反省を踏まえる）。
 */
export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();
  const shouldReduceMotion = useReducedMotion();

  return (
    <ul className="divide-y divide-ink-600 border-t border-b border-ink-600">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${baseId}-button-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <li key={item.question}>
            <h2>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="font-sans-jp flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-medium text-paper transition-colors hover:text-amber sm:text-base"
              >
                {item.question}
                <span aria-hidden="true" className={`shrink-0 text-amber transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>
                  +
                </span>
              </button>
            </h2>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="font-sans-jp pb-5 text-sm leading-relaxed text-mist">{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
