"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Copy,
  FolderGit2,
  Github,
  Home,
  Linkedin,
  Mail,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useTheme } from "./ThemeProvider";
import { cn } from "@/lib/utils";

interface CommandMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNotify: (message: string) => void;
}

interface CommandAction {
  id: string;
  group: "Navegação" | "Ações Rápidas" | "Links Externos";
  label: string;
  shortcut?: string;
  keywords: string[];
  icon: React.ComponentType<{ className?: string }>;
  run: () => void;
}

export function CommandMenu({
  open,
  onOpenChange,
  onNotify,
}: CommandMenuProps) {
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToSection = (id: string) => {
    onOpenChange(false);
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify(`E-mail copiado: ${PROFILE.email}`);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      onNotify(`E-mail: ${PROFILE.email}`);
    }
    onOpenChange(false);
  };

  const actions: CommandAction[] = useMemo(
    () => [
      {
        id: "nav-home",
        group: "Navegação",
        label: "Ir para Início",
        shortcut: "G H",
        keywords: ["inicio", "home", "hero", "topo"],
        icon: Home,
        run: () => scrollToSection("#inicio"),
      },
      {
        id: "nav-projects",
        group: "Navegação",
        label: "Ir para Projetos & Arquitetura",
        shortcut: "G P",
        keywords: ["projetos", "bento", "case study", "arquitetura"],
        icon: FolderGit2,
        run: () => scrollToSection("#projetos"),
      },
      {
        id: "nav-stack",
        group: "Navegação",
        label: "Ir para Matriz de Stack",
        shortcut: "G S",
        keywords: ["stack", "tecnologias", "typescript", "node", "kotlin"],
        icon: Code2,
        run: () => scrollToSection("#stack"),
      },
      {
        id: "nav-timeline",
        group: "Navegação",
        label: "Ir para Experiência & Formação",
        shortcut: "G E",
        keywords: ["experiencia", "formacao", "timeline", "carreira"],
        icon: Briefcase,
        run: () => scrollToSection("#experiencia"),
      },
      {
        id: "nav-contact",
        group: "Navegação",
        label: "Ir para Contato",
        shortcut: "G C",
        keywords: ["contato", "email", "mensagem"],
        icon: Mail,
        run: () => scrollToSection("#contato"),
      },
      {
        id: "action-copy-email",
        group: "Ações Rápidas",
        label: copied ? "E-mail copiado!" : `Copiar e-mail (${PROFILE.email})`,
        shortcut: "C",
        keywords: ["copiar", "email", "contato", "clipboard"],
        icon: copied ? Check : Copy,
        run: copyEmail,
      },
      {
        id: "action-theme",
        group: "Ações Rápidas",
        label:
          theme === "dark"
            ? "Alternar para modo claro"
            : "Alternar para modo escuro",
        shortcut: "T",
        keywords: ["tema", "theme", "dark", "light", "escuro", "claro"],
        icon: theme === "dark" ? Sun : Moon,
        run: () => {
          toggleTheme();
          onNotify(
            theme === "dark" ? "Tema claro ativado" : "Tema escuro ativado"
          );
          onOpenChange(false);
        },
      },
      {
        id: "link-github",
        group: "Links Externos",
        label: "Abrir GitHub",
        keywords: ["github", "codigo", "repositorios", "git"],
        icon: Github,
        run: () => {
          window.open(PROFILE.links.github, "_blank", "noopener,noreferrer");
          onOpenChange(false);
        },
      },
      {
        id: "link-linkedin",
        group: "Links Externos",
        label: "Abrir LinkedIn",
        keywords: ["linkedin", "perfil", "rede"],
        icon: Linkedin,
        run: () => {
          window.open(PROFILE.links.linkedin, "_blank", "noopener,noreferrer");
          onOpenChange(false);
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [theme, copied]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.keywords.some((k) => k.includes(q))
    );
  }, [actions, query]);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (filtered.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[activeIndex]?.run();
    }
  };

  const groups: CommandAction["group"][] = [
    "Navegação",
    "Ações Rápidas",
    "Links Externos",
  ];

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Paleta de comandos"
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[14vh]"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => onOpenChange(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            onKeyDown={handleKeyDown}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#111114]"
          >
            <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3 dark:border-white/[0.08]">
              <Search className="h-4 w-4 text-zinc-400" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Digite um comando ou seção..."
                className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-500"
              />
              <kbd className="rounded border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-white/10 dark:bg-white/[0.06] dark:text-zinc-400">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs text-zinc-500">
                  Nenhum comando encontrado para &ldquo;{query}&rdquo;.
                </div>
              ) : (
                groups.map((group) => {
                  const items = filtered.filter((a) => a.group === group);
                  if (items.length === 0) return null;
                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <div className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                        {group}
                      </div>
                      {items.map((item) => {
                        const globalIdx = filtered.findIndex(
                          (f) => f.id === item.id
                        );
                        const isActive = globalIdx === activeIndex;
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(globalIdx)}
                            onClick={item.run}
                            className={cn(
                              "flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-sm transition-colors",
                              isActive
                                ? "bg-zinc-100 text-zinc-950 dark:bg-white/[0.08] dark:text-white"
                                : "text-zinc-700 dark:text-zinc-300"
                            )}
                          >
                            <span className="flex items-center gap-2.5">
                              <Icon className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                              <span>{item.label}</span>
                            </span>
                            {item.shortcut ? (
                              <kbd className="rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-white/10 dark:text-zinc-400">
                                {item.shortcut}
                              </kbd>
                            ) : (
                              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-zinc-200 px-4 py-2 font-mono text-[10px] text-zinc-500 dark:border-white/[0.08]">
              <span>↑↓ navegar · ↵ executar</span>
              <span>Cmd/Ctrl + K</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
