"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BentoItem {
  className?: string;
  children: React.ReactNode;
}

interface BentoGridProps {
  children: React.ReactNode;
  className?: string;
}

export function BentoGrid({ children, className }: BentoGridProps) {
  return (
    <div
      className={cn(
        "grid auto-rows-[minmax(180px,auto)] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
        className
      )}
    >
      {children}
    </div>
  );
}

export function BentoItem({ className, children }: BentoItem) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-[#0a0e1a]/60 p-6 backdrop-blur-xl transition-all duration-500 hover:border-white/[0.12]",
        className
      )}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric-blue/30 to-transparent" />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
