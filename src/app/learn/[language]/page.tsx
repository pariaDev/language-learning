"use client";
import italian from "@/src/data/italian.json";
import french from "@/src/data/french.json";
import german from "@/src/data/german.json";
import spanish from "@/src/data/spanish.json";
import farsi from "@/src/data/farsi.json";
import turkish from "@/src/data/turkish.json";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Volume2 } from "lucide-react";
import { motion } from "motion/react";
import NumberCard from "@/src/components/NumberCards";
import NumberData from "@/src/components/NumberCards";

interface NumberData {
  number: number;
  text: string;
  // pronunciation: string;
}

export default function LanguagePage() {
  const params = useParams();
  const language = params.language as string;

  const languageData: Record<string, NumberData[]> = {
    italian,
    german,
    spanish,
    french,
    turkish,
    farsi,
    // spanish: [
    //   { num: 0, text: "cero", pronunciation: "SEH-roh" },
    //   { num: 1, text: "uno", pronunciation: "OO-noh" },
    //   { num: 2, text: "dos", pronunciation: "dohs" },
    //   { num: 3, text: "tres", pronunciation: "trehs" },
    //   { num: 4, text: "cuatro", pronunciation: "KWAH-troh" },
    //   { num: 5, text: "cinco", pronunciation: "SEEN-koh" },
    //   { num: 6, text: "seis", pronunciation: "says" },
    //   { num: 7, text: "siete", pronunciation: "see-EH-teh" },
    //   { num: 8, text: "ocho", pronunciation: "OH-choh" },
    //   { num: 9, text: "nueve", pronunciation: "NWEH-veh" },
    //   { num: 10, text: "diez", pronunciation: "dee-EHS" },
    // ],
  };

  const [inputNumber, setInputNumber] = useState("");
  const [selectedNumber, setSelectedNumber] = useState<NumberData | null>(null);

  const numbers = languageData[language];
  const displayLanguage = language.charAt(0).toUpperCase() + language.slice(1);

  // divide numbers into sections
  const sections = [
    {
      title: "Basics (0-10)",
      items: numbers.filter((n) => n.number >= 0 && n.number <= 10),
    },
    {
      title: "Teens (11-19)",
      items: numbers.filter((n) => n.number >= 11 && n.number <= 19),
    },
    {
      title: "Tens (20-100)",
      items: numbers.filter((n) => n.number >= 20),
    },
  ];

  const handleInputChange = (value: string) => {
    setInputNumber(value);

    const num = parseInt(value, 10);

    const found = numbers?.find((item) => item.number === num);

    setSelectedNumber(found || null);
  };

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);

    const langCode =
      {
        italian: "it-IT",
        french: "fr-FR",
        german: "de-DE",
        spanish: "es-ES",
        farsi: "fa-IR",
        turkish: "tr-TR",
      }[language] || "en-US";

    utterance.lang = langCode;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  if (!numbers) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">
            Language Not Found
          </h1>

          <Link href="/" className="text-violet-400 hover:text-violet-300">
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen  p-8">
      <div className="max-w-6xl mx-auto">
        {/* back to home btn */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 mb-10 px-5 py-3 rounded-2xl bg-indigo-800/40 border border-white/10 text-indigo-950 hover:bg-indigo-800/30 transition-all"
        >
          ← Back
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 flex flex-col md:flex-row justify-between"
        >
          {/* title on left */}
          <div>
            <h1 className="text-5xl md:text-6xl font-black text-indigo-950">
              Learn Numbers in <br className="hidden md:block" />
              {displayLanguage}
            </h1>

            <p className="mt-4 text-lg text-indigo-950/60">
              Click the speaker icon to hear native pronunciation.
            </p>
          </div>

          {/* search input on right (desktop) or beneath(mobile)*/}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            className="mt-10 md:mt-0"
          >
            <div
              className="
      w-full md:w-[420px]
      rounded-[32px]
      border border-white/40
      bg-white/40
      backdrop-blur-2xl
      shadow-xl shadow-violet-100/50
      p-6
    "
            >
              {/* Header */}

              <div className="mb-6">
                <h2 className="text-2xl font-bold text-indigo-950">
                  Number Lookup
                </h2>

                <p className="mt-1 text-sm text-indigo-950/60">
                  Type any number from 0 to 100
                </p>
              </div>

              {/* Input */}

              <div className="relative">
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={inputNumber}
                  onChange={(e) => handleInputChange(e.target.value)}
                  placeholder="e.g. 42"
                  className="
          w-full
          rounded-2xl
          border border-white/50
          bg-white/70
          px-5 py-4
          text-lg
          text-indigo-950
          placeholder:text-indigo-400
          outline-none
          transition-all
          focus:border-violet-400
          focus:ring-4
          focus:ring-violet-200/60
        "
                />

                <div className="absolute right-5 top-1/2 -translate-y-1/2 text-2xl">
                  🔍
                </div>
              </div>

              {/* Result */}

              {selectedNumber && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="
          mt-6
          rounded-3xl
          bg-gradient-to-br
          from-violet-500
          to-fuchsia-500
          p-6
          text-white
          shadow-lg
        "
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-white/70 text-sm">Number</p>

                      <h3 className="text-6xl font-black">
                        {selectedNumber.number}
                      </h3>
                    </div>

                    <button
                      onClick={() => speak(selectedNumber.text)}
                      className="
              h-14 w-14
              rounded-full
              bg-white/20
              backdrop-blur-lg
              flex items-center justify-center
              hover:scale-110
              transition
            "
                    >
                      <Volume2 className="w-6 h-6 text-white" />
                    </button>
                  </div>

                  <div className="mt-6">
                    <p className="text-sm text-white/70">Translation</p>

                    <p className="text-3xl font-semibold mt-1">
                      {selectedNumber.text}
                    </p>
                  </div>
                </motion.div>
              )}

              {inputNumber && !selectedNumber && (
                <div className="mt-6 rounded-2xl bg-red-50 p-4">
                  <p className="text-center text-red-500">
                    Number not found. Try a value between 0 and 100.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>

        {/* ------------------ number sections ------------------------- */}
        <div className="space-y-12">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-3xl font-bold mb-6 text-slate-800">
                {section.title}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {section.items.map((item, index) => (
                  <NumberCard
                    key={item.number}
                    item={item}
                    index={index}
                    speak={speak}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
