"use client";

import React, { useState } from "react";
import { Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface ContactFooterProps {
  onNotify: (message: string) => void;
}

export function ContactFooter({ onNotify }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify(`E-mail copiado: ${PROFILE.email}`);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify(`E-mail: ${PROFILE.email}`);
    }
  };

  return (
    <footer id="contato" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-2xl border border-zinc-200/80 bg-white/80 p-8 dark:border-white/[0.08] dark:bg-[#111114]/90 sm:p-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
                04 / Contato
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
                Vamos construir algo sólido juntos.
              </h2>
              <p className="mt-2 max-w-lg text-sm text-zinc-600 dark:text-zinc-400">
                Aberto para oportunidades Full-Stack, projetos sob demanda e
                conversas técnicas sobre arquitetura web e APIs.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {copied ? "Copiado!" : PROFILE.email}
              </button>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-300 dark:border-white/10 dark:text-zinc-200 dark:hover:border-white/25"
              >
                <Mail className="h-4 w-4" />
                Enviar E-mail
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-zinc-200/80 pt-6 text-xs text-zinc-500 dark:border-white/[0.07] sm:flex-row sm:items-center">
            <p className="font-mono">
              © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
            </p>
            <div className="flex items-center gap-4">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
