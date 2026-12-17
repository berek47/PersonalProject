"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { useUI } from "@/store/ui";

export function Toast() {
  const toast = useUI((s) => s.toast);
  const [hiddenId, setHiddenId] = useState<number | null>(null);
  const visible = toast && toast.id !== hiddenId ? toast : null;

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setHiddenId(toast.id), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[80] flex justify-center px-4" role="status" aria-live="polite">
      <AnimatePresence>
        {visible && (
          <motion.div
            key={visible.id}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
            className="card-lux flex items-center gap-3 px-5 py-3 text-sm shadow-2xl shadow-black/30"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-gold text-on-gold">
              <Check className="h-3.5 w-3.5" />
            </span>
            {visible.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
