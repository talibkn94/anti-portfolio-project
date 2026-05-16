"use client";
import TechIcon from "./TechIcon";

const allTechs = [
  "java","springboot","aws","docker","kubernetes","kafka","redis","mysql",
  "mongodb","elasticsearch","jenkins","grafana","react","nextjs","stripe",
  "git","rabbitmq","angular","tailwind","postman","swagger","gradle",
];

export default function MarqueeSlider({ direction = "left", speed = 35 }: { direction?: "left" | "right"; speed?: number }) {
  const items = [...allTechs, ...allTechs];

  return (
    <div className="group relative overflow-hidden py-3">
      {/* Fade edges */}
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-black to-transparent sm:w-24" />
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-black to-transparent sm:w-24" />
      <div
        className="flex w-max items-center gap-6 group-hover:[animation-play-state:paused]"
        style={{
          animation: `${direction === "left" ? "marquee" : "marquee-reverse"} ${speed}s linear infinite`,
        }}
      >
        {items.map((tech, i) => (
          <TechIcon key={`${tech}-${i}`} name={tech} size={24} showLabel={false} />
        ))}
      </div>
    </div>
  );
}
