"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

export function PageLoader() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(reduce);

  useEffect(() => {
    if (reduce) return;
    const t = setTimeout(() => setDone(true), 1600);
    return () => clearTimeout(t);
  }, [reduce]);

  if (reduce) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-paper px-6"
      initial={{ y: 0 }}
      animate={done ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* Name — fades/slides in, centered */}
      <motion.p
        className="font-display text-4xl font-bold tracking-tight text-ink md:text-6xl"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        {site.name}
      </motion.p>

      <motion.p
        className="mt-3 font-mono text-xs uppercase tracking-[0.3em] text-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.45 }}
      >
        {site.role}
      </motion.p>

      {/* Loading bar */}
      <div className="mt-10 h-px w-48 overflow-hidden bg-line md:w-64">
        <motion.div
          className="h-full bg-accent"
          initial={{ width: "0%" }}
          animate={{ width: done ? "100%" : "70%" }}
          transition={{ duration: done ? 0.35 : 1.3, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
}
