"use client";

import Link from "next/link";

interface LanguageCardProps {
  name: string;
  emoji: string;
  icon?: string;
  href: string;
}

export function LanguageCard({ name, emoji, icon, href }: LanguageCardProps) {
  return (
    <Link
      href={href}
      className="
        bg-linear-to-br
      from-violet-100
      to-sky-100
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-white/70
    
        backdrop-blur-xl
        shadow-lg
        hover:shadow-2xl
        hover:scale-105
        transition-all
        duration-300
        p-5
      "
    >
      <div className="absolute inset-0 bg-gradient-to-br from-violet-100/40 via-sky-100/30 to-pink-100/40 opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="relative flex flex-col items-center gap-2">
        <div className="flex gap-2 items-center">
          <span className="text-4xl">{emoji}</span>

          {icon && <span className="text-3xl">{icon}</span>}
        </div>

        <h3 className="font-semibold text-slate-800">{name}</h3>
      </div>
    </Link>
  );
}
