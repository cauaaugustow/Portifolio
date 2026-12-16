"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Database,
  ExternalLink,
  Github,
  Globe,
  Server,
  X,
} from "lucide-react";
import { PROJECTS, type ProjectCaseStudy } from "@/data/portfolio";
import { SpotlightCard } from "./SpotlightCard";
import { cn } from "@/lib/utils";

const NODE_ICONS = {
  Client: Globe,
  API: Server,
  Database: Database,
  Infra: Box,
} as const;

export function BentoProjects() {
  const [selected, setSelected] = useState<ProjectCaseStudy | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      id="projetos"
      className="border-b border-zinc-200/80 py-20 dark:border-white/[0.07] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
              01 / Projetos & Arquitetura
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
              Case studies orientados a engenharia
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-600 dark:text-zinc-400">
            Clique em qualquer projeto para inspecionar o problema, as decisões
            de arquitetura e o fluxo entre Front-end, API, Banco e Docker.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-12">
          {PROJECTS.map((project, index) => {
            const isHeroCard = index === 0;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className={cn(isHeroCard ? "md:col-span-12" : "md:col-span-6")}
              >
                <SpotlightCard
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelected(project)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelected(project);
                    }
                  }}
                  className="group h-full cursor-pointer p-6 hover:border-zinc-300 dark:hover:border-white/20"
                >
                  <div
                    className={cn(
                      "flex h-full flex-col justify-between gap-6",
                      isHeroCard && "lg:grid lg:grid-cols-12 lg:items-center"
                    )}
                  >
                    <div className={cn(isHeroCard && "lg:col-span-7")}>
                      <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                        <span>{project.category}</span>
                        <span>·</span>
                        <span>{project.year}</span>
                      </div>

                      <h3 className="mt-2 flex items-center gap-2 text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                        {project.name}
                        <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-500" />
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {project.tagline}
                      </p>

                      <div className="mt-4 rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-3 dark:border-white/[0.06] dark:bg-white/[0.02]">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                          Desafio Técnico Resolvido
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                          {project.challengeSummary}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Mini diagrama inline no card destaque ou métricas nos demais */}
                    <div
                      className={cn(
                        "flex flex-col justify-between gap-4",
                        isHeroCard && "lg:col-span-5"
                      )}
                    >
                      {isHeroCard && (
                        <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/90 p-4 dark:border-white/[0.07] dark:bg-[#09090B]/90">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                            Fluxo de Arquitetura
                          </p>
                          <div className="mt-3 grid grid-cols-2 gap-2">
                            {project.architectureFlow.map((node) => {
                              const Icon = NODE_ICONS[node.layer];
                              return (
                                <div
                                  key={node.layer}
                                  className="rounded-lg border border-zinc-200 bg-white p-2.5 dark:border-white/[0.07] dark:bg-[#111114]"
                                >
                                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                                    <Icon className="h-3 w-3" />
                                    {node.layer}
                                  </div>
                                  <p className="mt-1 text-xs font-medium text-zinc-900 dark:text-zinc-100">
                                    {node.title}
                                  </p>
                                  <p className="text-[11px] text-zinc-500">
                                    {node.tech}
                                  </p>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/80 pt-4 dark:border-white/[0.07]">
                        <div className="flex flex-wrap gap-4">
                          {project.metrics.map((m) => (
                            <div key={m.label}>
                              <p className="font-mono text-[10px] uppercase text-zinc-500">
                                {m.label}
                              </p>
                              <p className="font-mono text-xs font-medium text-zinc-900 dark:text-zinc-100">
                                {m.value}
                              </p>
                            </div>
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                          Ver Case Study
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Modal de Case Study */}
      <AnimatePresence>
        {selected && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="relative z-10 max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#111114] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                    {selected.category} · {selected.year}
                  </p>
                  <h3
                    id="case-study-title"
                    className="mt-1 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
                  >
                    {selected.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                    {selected.tagline}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Fechar case study"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 transition-colors hover:text-zinc-950 dark:border-white/10 dark:text-zinc-400 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* 1. O Problema */}
              <div className="mt-6 rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-4 dark:border-white/[0.07] dark:bg-white/[0.02]">
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                  1. O Problema
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {selected.problem}
                </p>
              </div>

              {/* 2. Decisões de Arquitetura + Diagrama Visual */}
              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                  2. Decisões de Arquitetura
                </h4>

                {/* Diagrama conectando Front -> API -> Banco -> Docker */}
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-4">
                  {selected.architectureFlow.map((node, i) => {
                    const Icon = NODE_ICONS[node.layer];
                    return (
                      <div key={node.layer} className="relative">
                        <div className="h-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-white/[0.08] dark:bg-[#09090B]">
                          <div className="flex items-center justify-between font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                            <span className="flex items-center gap-1">
                              <Icon className="h-3 w-3" />
                              {node.layer}
                            </span>
                            <span className="text-zinc-400">0{i + 1}</span>
                          </div>
                          <p className="mt-1.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                            {node.title}
                          </p>
                          <p className="mt-0.5 font-mono text-[10.5px] text-zinc-500">
                            {node.tech}
                          </p>
                          <p className="mt-1.5 text-[11px] leading-snug text-zinc-600 dark:text-zinc-400">
                            {node.detail}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <ul className="mt-4 space-y-2.5">
                  {selected.architectureDecisions.map((decision) => (
                    <li
                      key={decision}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 3. Stack Utilizada */}
              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                  3. Stack Utilizada
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {selected.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* 4. Links */}
              <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-zinc-200 pt-5 dark:border-white/[0.08]">
                <a
                  href={selected.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-300 dark:border-white/10 dark:text-zinc-200 dark:hover:border-white/25"
                >
                  <Github className="h-4 w-4" />
                  Ver Código
                </a>
                {selected.links.live && (
                  <a
                    href={selected.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Abrir Deploy
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
