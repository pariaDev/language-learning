"use client";
import italian from "../../data/italian.json";
import french from "../../data/french.json";
import german from "../../data/german.json";
import spanish from "../../data/spanish.json";
import farsi from "../../data/farsi.json";
import turkish from "../../data/turkish.json";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Volume2 } from "lucide-react";
import { motion } from "motion/react";
import NumberCard from "@/app/components/NumberCards";
import NumberData from "@/app/components/NumberCards";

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
    <main className="min-h-screen bg-linear-to-br from-violet-100 to-sky-100 p-8">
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
          >
            <div className="mt-8 flex flex-row gap-10 rounded-3xl border border-white/10 bg-linear-to-br from-indigo-500/40 to-fuchsia-500/30 backdrop-blur-xl p-8">
              <div>
                <h2 className="text-3xl font-bold text-white/80 mb-6">
                  Number Lookup
                </h2>

                <input
                  type="number"
                  min="0"
                  max="10"
                  value={inputNumber}
                  onChange={(e) => handleInputChange(e.target.value)}
                  placeholder="Enter a number (0-10)"
                  className="w-full rounded-2xl bg-white/10 border border-white/20 px-5 py-4 text-white placeholder:text-indigo-900/40 outline-none focus:border-violet-400"
                />
              </div>

              {/* open a card when a numbeer was searched */}
              {selectedNumber && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-2xl bg-white/5 border border-white/10 p-4 pt-2"
                >
                  <div className="flex justify-between items-start">
                    <h3 className="text-7xl  font-black text-white">
                      {selectedNumber.number}
                    </h3>

                    <button
                      onClick={() => speak(selectedNumber.text)}
                      className="p-3 ml-8 mt-4 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:scale-110 transition-transform"
                    >
                      <Volume2 className="w-5 h-5 text-white" />
                    </button>
                  </div>

                  <div className="mt-6 space-y-4">
                    <div>
                      <p className="text-white/50 text-sm">Translation</p>

                      <p className="text-3xl text-white">
                        {selectedNumber.text}
                      </p>
                    </div>

                    <div>
                      <p className="text-white/50 text-sm">Pronunciation</p>

                      {/* <p className="text-xl text-white/80">
                        {selectedNumber.pronunciation}
                      </p> */}
                    </div>
                  </div>
                </motion.div>
              )}

              {inputNumber && !selectedNumber && (
                <p className="mt-6 text-center text-white/50">
                  Number not found. Try a value from 0 to 100.
                </p>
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
