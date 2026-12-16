"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Command,
  Cpu,
  Database,
  Layers,
  Terminal,
} from "lucide-react";
import { HERO_LAYERS, PROFILE } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface HeroProps {
  onOpenCommand: () => void;
}

const LAYER_ICONS = {
  frontend: Layers,
  backend: Cpu,
  infra: Database,
} as const;

export function Hero({ onOpenCommand }: HeroProps) {
  const [activeLayerId, setActiveLayerId] =
    useState<(typeof HERO_LAYERS)[number]["id"]>("frontend");

  const activeLayer =
    HERO_LAYERS.find((l) => l.id === activeLayerId) ?? HERO_LAYERS[0];

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-zinc-200/80 dark:border-white/[0.07]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-subtle [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:pb-28">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Coluna Esquerda: Proposta de valor */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.07] px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {PROFILE.availability}
            </div>

            <p className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
              {PROFILE.name} — {PROFILE.role}
            </p>

            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl sm:leading-[1.08]">
              {PROFILE.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {PROFILE.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projetos"
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white transition-all hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
              >
                Explorar Arquitetura
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onOpenCommand}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:border-white/20 dark:hover:text-white"
              >
                <Command className="h-3.5 w-3.5" />
                Abrir Command Palette
                <kbd className="ml-1 rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-white/10 dark:text-zinc-400">
                  ⌘K
                </kbd>
              </button>
            </div>

            <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-zinc-200/80 pt-6 dark:border-white/[0.07]">
              <div>
                <p className="font-mono text-xs text-zinc-500">STACK CORE</p>
                <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  TS · Node · Kotlin
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-zinc-500">DADOS</p>
                <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  Postgres · MySQL
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-zinc-500">RUNTIME</p>
                <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  Docker · REST
                </p>
              </div>
            </div>
          </motion.div>

          {/* Coluna Direita: Prova de Engenharia Interativa */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl shadow-black/[0.03] dark:border-white/[0.09] dark:bg-[#111114] dark:shadow-black/40">
              {/* Top bar do terminal */}
              <div className="flex items-center justify-between border-b border-zinc-200/80 px-4 py-3 dark:border-white/[0.07]">
                <div className="flex items-center gap-2">
                  <Terminal className="h-3.5 w-3.5 text-emerald-500" />
                  <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
                    architecture-inspector.ts
                  </span>
                </div>
                <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                  {activeLayer.latency}
                </span>
              </div>

              {/* Switcher de camadas */}
              <div
                role="tablist"
                aria-label="Camadas da arquitetura"
                className="grid grid-cols-3 gap-1 border-b border-zinc-200/80 bg-zinc-50/70 p-1.5 dark:border-white/[0.07] dark:bg-white/[0.02]"
              >
                {HERO_LAYERS.map((layer) => {
                  const Icon = LAYER_ICONS[layer.id];
                  const selected = layer.id === activeLayerId;
                  return (
                    <button
                      key={layer.id}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      onClick={() => setActiveLayerId(layer.id)}
                      className={cn(
                        "relative flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors",
                        selected
                          ? "text-zinc-950 dark:text-white"
                          : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
                      )}
                    >
                      {selected && (
                        <motion.span
                          layoutId="hero-layer-pill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-lg border border-zinc-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.07]"
                        />
                      )}
                      <Icon className="relative z-10 h-3.5 w-3.5" />
                      <span className="relative z-10">{layer.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Conteúdo dinâmico da camada */}
              <div className="p-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeLayer.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                      <span className="truncate">
                        <span className="text-emerald-500">$</span>{" "}
                        {activeLayer.command}
                      </span>
                      <span className="shrink-0 text-zinc-400 dark:text-zinc-500">
                        {activeLayer.endpoint}
                      </span>
                    </div>

                    <pre className="mt-3 overflow-x-auto rounded-xl border border-zinc-200/80 bg-zinc-950 p-3.5 font-mono text-[11.5px] leading-relaxed text-zinc-200 dark:border-white/[0.06] dark:bg-[#09090B]">
                      <code>{activeLayer.code}</code>
                    </pre>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {activeLayer.highlights.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 font-mono text-[10.5px] text-zinc-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
