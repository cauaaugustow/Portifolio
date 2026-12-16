"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { TIMELINE } from "@/data/portfolio";

export function Timeline() {
  return (
    <section
      id="experiencia"
      className="border-b border-zinc-200/80 py-20 dark:border-white/[0.07] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
            03 / Trajetória
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
            Experiência & Formação
          </h2>
          <p className="mt-2 max-w-xl text-sm text-zinc-600 dark:text-zinc-400">
            Foco em entregas concretas, confiabilidade de sistemas e evolução
            contínua em engenharia de software.
          </p>
        </div>

        <div className="relative mt-12 space-y-8 before:absolute before:bottom-2 before:left-[15px] before:top-2 before:w-px before:bg-zinc-200 dark:before:bg-white/[0.08]">
          {TIMELINE.map((entry, idx) => {
            const Icon =
              entry.type === "experience" ? Briefcase : GraduationCap;
            return (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="relative pl-12"
              >
                <div className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 dark:border-white/10 dark:bg-[#111114] dark:text-emerald-400">
                  <Icon className="h-3.5 w-3.5" />
                </div>

                <div className="rounded-2xl border border-zinc-200/80 bg-white/80 p-6 dark:border-white/[0.08] dark:bg-[#111114]/90">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
                        {entry.role}
                      </h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        {entry.organization}
                      </p>
                    </div>
                    <span className="self-start rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-600 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-400 sm:self-auto">
                      {entry.period}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {entry.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {entry.impacts.map((impact) => (
                      <li
                        key={impact}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                        <span>{impact}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {entry.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10.5px] text-zinc-600 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
