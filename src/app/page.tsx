"use client";

import React, { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { CommandMenu } from "@/components/CommandMenu";
import { Hero } from "@/components/Hero";
import { BentoProjects } from "@/components/BentoProjects";
import { StackMatrix } from "@/components/StackMatrix";
import { Timeline } from "@/components/Timeline";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2400);
  }, []);

  return (
    <div className="relative min-h-screen">
      <Navbar onOpenCommand={() => setCommandOpen(true)} />

      <main>
        <Hero onOpenCommand={() => setCommandOpen(true)} />
        <BentoProjects />
        <StackMatrix />
        <Timeline />
      </main>

      <ContactFooter onNotify={notify} />

      <CommandMenu
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onNotify={notify}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-5 right-5 z-50 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 font-mono text-xs text-zinc-800 shadow-lg dark:border-white/10 dark:bg-[#111114] dark:text-zinc-100"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
