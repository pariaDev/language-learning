"use client";

import { useEffect } from "react";
import { LanguageCard } from "./components/LanguageCard";
import { MouseFollowingEyes } from "./components/MouseFollowing";

const languages = [
  {
    name: "Italian",
    emoji: "🇮🇹",
    href: "/learn/italian",
    icon: "🍝",
  },
  {
    name: "French",
    emoji: "🇫🇷",
    href: "/learn/french",
    icon: "🥐",
  },
  {
    name: "Spanish",
    emoji: "🇪🇸",
    href: "/learn/spanish",
    icon: "💃🏻",

    delay: "2s",
  },
  {
    name: "German",
    emoji: "🇩🇪",
    href: "/learn/german",
    icon: "🍺",
  },
  {
    name: "Turkish",
    emoji: "🇹🇷",
    href: "/learn/turkish",
    icon: "🕌",
  },
  {
    name: "Farsi",
    emoji: "fa",
    href: "/learn/farsi",
    icon: "🍝",
  },
];

export default function HomePage() {
  // useEffect(() => {
  //   const loadVoices = () => {
  //     const voices = window.speechSynthesis.getVoices();

  //     voices.forEach((voice) => {
  //       console.log(voice.name, voice.lang);
  //     });
  //   };

  //   loadVoices();

  //   window.speechSynthesis.onvoiceschanged = loadVoices;

  //   return () => {
  //     window.speechSynthesis.onvoiceschanged = null;
  //   };
  // }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#f8fafc] relative">
      {/* background blobs */}
      <div className="absolute top-20 left-20 h-80 w-80 rounded-full bg-violet-200/50 blur-[120px]" />
      <div className="absolute bottom-20 right-20 h-80 w-80 rounded-full bg-indigo-200/50 blur-[120px]" />
      <div className="absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-100/60 blur-[100px]" />

      {/* navbar */}
      <nav className="max-w-7xl mx-auto px-8 py-8 flex items-center justify-between">
        <h2 className="font-black text-2xl text-slate-900">Linguo</h2>

        <div className="flex gap-8 text-slate-600">
          <button>Home</button>
          <button>Languages</button>
          <button>About</button>
        </div>
      </nav>

      {/* hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[85vh] flex items-center">
        {/* MOBILE ---------------------------------------*/}
        <div className="w-full lg:hidden">
          <div className="flex flex-col items-center text-center">
            <h1 className="text-5xl font-black tracking-tight text-slate-900">
              Learn
              <br />
              Languages
            </h1>

            <p className="mt-4 text-slate-600 max-w-md">
              Master numbers, vocabulary and pronunciation through interactive
              visual lessons.
            </p>

            <div className="mt-8 scale-75">
              <MouseFollowingEyes />
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 w-full max-w-md">
              {languages.map((language) => (
                <LanguageCard
                  key={language.name}
                  name={language.name}
                  emoji={language.emoji}
                  icon={language.icon}
                  href={language.href}
                />
              ))}
            </div>
          </div>
        </div>

        {/* DESKTOP------------------ */}
        <div className="hidden lg:flex w-full items-center justify-between">
          {/* LEFT */}

          <div className="flex flex-col gap-8 w-64">
            <LanguageCard {...languages[0]} />
            <LanguageCard {...languages[1]} />
            <LanguageCard {...languages[2]} />
          </div>

          {/* CENTER */}
          <div className="flex flex-col items-center text-center">
            <h1 className="text-7xl font-black tracking-tight text-slate-900">
              Learn
              <br />
              Languages
            </h1>

            <p className="mt-4 text-lg text-slate-600 max-w-md">
              Master numbers, vocabulary and pronunciation through interactive
              visual lessons.
            </p>

            <div className="mt-10 scale-110">
              <MouseFollowingEyes />
            </div>
          </div>

          {/* RIGHT COLUMN */}

          <div className="flex flex-col gap-8 w-64">
            <LanguageCard {...languages[3]} />
            <LanguageCard {...languages[4]} />
            <LanguageCard {...languages[5]} />
          </div>
        </div>
      </section>
    </main>
  );
}
