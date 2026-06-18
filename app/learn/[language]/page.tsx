"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Volume2 } from "lucide-react";
import { motion } from "motion/react";
import NumberCard from "@/app/components/NumberCards";
import NumberData from "@/app/components/NumberCards";

interface NumberData {
  num: number;
  text: string;
  pronunciation: string;
}

export default function LanguagePage() {
  const params = useParams();
  const language = params.language as string;

  const languageData: Record<string, NumberData[]> = {
    italian: [
      { num: 0, text: "zero", pronunciation: "ZEH-roh" },
      { num: 1, text: "uno", pronunciation: "OO-noh" },
      { num: 2, text: "due", pronunciation: "DOO-eh" },
      { num: 3, text: "tre", pronunciation: "treh" },
      { num: 4, text: "quattro", pronunciation: "KWAH-troh" },
      { num: 5, text: "cinque", pronunciation: "CHEEN-kweh" },
      { num: 6, text: "sei", pronunciation: "say" },
      { num: 7, text: "sette", pronunciation: "SET-teh" },
      { num: 8, text: "otto", pronunciation: "OH-toh" },
      { num: 9, text: "nove", pronunciation: "NOH-veh" },
      { num: 10, text: "dieci", pronunciation: "dee-EH-chee" },
    ],

    french: [
      { num: 0, text: "zéro", pronunciation: "zay-ROH" },
      { num: 1, text: "un", pronunciation: "uhn" },
      { num: 2, text: "deux", pronunciation: "duh" },
      { num: 3, text: "trois", pronunciation: "twah" },
      { num: 4, text: "quatre", pronunciation: "KAH-truh" },
      { num: 5, text: "cinq", pronunciation: "sank" },
      { num: 6, text: "six", pronunciation: "sees" },
      { num: 7, text: "sept", pronunciation: "set" },
      { num: 8, text: "huit", pronunciation: "weet" },
      { num: 9, text: "neuf", pronunciation: "nuhf" },
      { num: 10, text: "dix", pronunciation: "dees" },
    ],

    german: [
      { num: 0, text: "null", pronunciation: "nool" },
      { num: 1, text: "eins", pronunciation: "eyens" },
      { num: 2, text: "zwei", pronunciation: "tsvey" },
      { num: 3, text: "drei", pronunciation: "dry" },
      { num: 4, text: "vier", pronunciation: "feer" },
      { num: 5, text: "fünf", pronunciation: "fuhnf" },
      { num: 6, text: "sechs", pronunciation: "zeks" },
      { num: 7, text: "sieben", pronunciation: "ZEE-ben" },
      { num: 8, text: "acht", pronunciation: "ahkt" },
      { num: 9, text: "neun", pronunciation: "noyn" },
      { num: 10, text: "zehn", pronunciation: "tsayn" },
    ],

    spanish: [
      { num: 0, text: "cero", pronunciation: "SEH-roh" },
      { num: 1, text: "uno", pronunciation: "OO-noh" },
      { num: 2, text: "dos", pronunciation: "dohs" },
      { num: 3, text: "tres", pronunciation: "trehs" },
      { num: 4, text: "cuatro", pronunciation: "KWAH-troh" },
      { num: 5, text: "cinco", pronunciation: "SEEN-koh" },
      { num: 6, text: "seis", pronunciation: "says" },
      { num: 7, text: "siete", pronunciation: "see-EH-teh" },
      { num: 8, text: "ocho", pronunciation: "OH-choh" },
      { num: 9, text: "nueve", pronunciation: "NWEH-veh" },
      { num: 10, text: "diez", pronunciation: "dee-EHS" },
    ],
  };

  const [inputNumber, setInputNumber] = useState("");
  const [selectedNumber, setSelectedNumber] = useState<NumberData | null>(null);

  const numbers = languageData[language];

  const displayLanguage = language.charAt(0).toUpperCase() + language.slice(1);

  const handleInputChange = (value: string) => {
    setInputNumber(value);

    const num = parseInt(value, 10);

    const found = numbers?.find((item) => item.num === num);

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
          className="mb-12 flex flex-row justify-between"
        >
          {/* title on left */}
          <div>
            <h1 className="text-6xl font-black text-indigo-950">
              Learn Numbers in <br />
              {displayLanguage}
            </h1>

            <p className="mt-4 text-lg text-indigo-950/60">
              Click the speaker icon to hear native pronunciation.
            </p>
          </div>

          {/* search input on right */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="flex flex-row gap-10 rounded-3xl border border-white/10 bg-linear-to-br from-indigo-500/40 to-fuchsia-500/30 backdrop-blur-xl p-8">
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
                      {selectedNumber.num}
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

                      <p className="text-xl text-white/80">
                        {selectedNumber.pronunciation}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {inputNumber && !selectedNumber && (
                <p className="mt-6 text-center text-white/50">
                  Number not found. Try a value from 0 to 10.
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>

        <div className=" md:flex flex-row justify-between">
          {/* LEFT COLUMN */}

          <div className="flex flex-col gap-4">
            {numbers.map((item, index) => (
              <NumberCard
                key={item.num}
                item={item}
                index={index}
                speak={speak}
              />
            ))}
          </div>

          <div className="flex flex-col gap-4">
            {numbers.map((item, index) => (
              <NumberCard
                key={item.num}
                item={item}
                index={index}
                speak={speak}
              />
            ))}
          </div>

          <div className="flex flex-col gap-4">
            {numbers.map((item, index) => (
              <NumberCard
                key={item.num}
                item={item}
                index={index}
                speak={speak}
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
