"use client";
import { motion } from "framer-motion";
import { techIcons, getIconUrl } from "@/data/techIcons";

interface TechIconProps {
  name: string;
  size?: number;
  showLabel?: boolean;
  className?: string;
}

export default function TechIcon({ name, size = 24, showLabel = true, className = "" }: TechIconProps) {
  const info = techIcons[name];
  const url = getIconUrl(name);
  if (!info) return null;

  const containerPad = 10; // fixed padding around icon
  const boxSize = size + containerPad * 2;

  return (
    <motion.div
      whileHover={{ scale: 1.1, y: -2 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className={`group flex flex-col items-center gap-1.5 ${className}`}
    >
      <div
        className="relative flex shrink-0 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.03] transition-all duration-300 group-hover:border-white/[0.14] group-hover:bg-white/[0.05]"
        style={{
          width: boxSize,
          height: boxSize,
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.boxShadow = `0 0 16px ${info.color}35`;
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.boxShadow = "none";
        }}
      >
        {url ? (
          <img
            src={url}
            alt={info.label}
            width={size}
            height={size}
            className="select-none"
            style={{ filter: "brightness(1.05) saturate(1.1)" }}
          />
        ) : (
          <div
            className="flex items-center justify-center rounded-lg text-[10px] font-bold"
            style={{
              width: size,
              height: size,
              backgroundColor: info.color + "20",
              color: info.color,
            }}
          >
            {info.label.slice(0, 2)}
          </div>
        )}
      </div>
      {showLabel && (
        <span className="max-w-[60px] truncate text-center text-[11px] leading-tight text-[#94a3b8] transition-colors group-hover:text-white">
          {info.label}
        </span>
      )}
    </motion.div>
  );
}
