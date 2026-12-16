"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Sparkles } from "lucide-react";
import { STACK_LAYERS } from "@/data/portfolio";
import { SpotlightCard } from "./SpotlightCard";
import { cn } from "@/lib/utils";

export function StackMatrix() {
  const [onlyProduction, setOnlyProduction] = useState(false);

  return (
    <section
      id="stack"
      className="border-b border-zinc-200/80 py-20 dark:border-white/[0.07] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
              02 / Matriz Técnica
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
              Stack organizada por camada de arquitetura
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setOnlyProduction((prev) => !prev)}
            className={cn(
              "inline-flex items-center gap-2 self-start rounded-xl border px-3.5 py-2 font-mono text-xs transition-colors sm:self-auto",
              onlyProduction
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300"
            )}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {onlyProduction
              ? "Mostrando apenas Produção"
              : "Filtrar: Uso em Produção"}
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {STACK_LAYERS.map((layer, layerIndex) => {
            const items = onlyProduction
              ? layer.items.filter((i) => i.inProduction)
              : layer.items;

            return (
              <motion.div
                key={layer.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.35, delay: layerIndex * 0.06 }}
              >
                <SpotlightCard className="h-full p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[10.5px] uppercase tracking-wider text-zinc-500">
                        {layer.code}
                      </p>
                      <h3 className="mt-1 text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                        {layer.label}
                      </h3>
                    </div>
                    <span className="rounded-md border border-zinc-200 px-2 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-white/10 dark:text-zinc-400">
                      {items.length} itens
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {layer.description}
                  </p>

                  <div className="mt-5 divide-y divide-zinc-200/80 border-t border-zinc-200/80 dark:divide-white/[0.06] dark:border-white/[0.06]">
                    {items.map((item) => (
                      <div key={item.name} className="py-3 first:pt-3 last:pb-0">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                              {item.name}
                            </span>
                            <span className="font-mono text-[10.5px] text-zinc-500">
                              · {item.role}
                            </span>
                          </div>
                          {item.inProduction ? (
                            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-700 dark:text-emerald-400">
                              <CheckCircle2 className="h-3 w-3" />
                              Produção
                            </span>
                          ) : (
                            <span className="rounded-full border border-zinc-200 px-2 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-white/10 dark:text-zinc-400">
                              Workflow
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                          {item.highlight}
                        </p>
                      </div>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
