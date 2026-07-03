// components/NumberCard.tsx
import { motion } from "framer-motion";
import { Volume2 } from "lucide-react";

interface NumberItem {
  number: number;
  text: string;
  // pronunciation: string;
}

interface NumberCardProps {
  item: NumberItem;
  index: number;
  speak: (text: string) => void;
}

const NumberCard: React.FC<NumberCardProps> = ({ item, index, speak }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        delay: index * 0.05,
      }}
      className="bg-white/10 backdrop-blur-xl border border-indigo-500/10 rounded-2xl py-2 px-4 hover:ring-2 ring-violet-400  transition-all"
    >
      <div className="flex items-center justify-between">
        <div className="flex gap-4">
          <span className="text-2xl text-indigo-950/40 font-mono w-8">
            {item.number}
          </span>

          <div>
            <p className="text-lg text-indigo-950">{item.text}</p>
            {/* <p className="text-xs text-indigo-950/50">{item.pronunciation}</p> */}
          </div>
        </div>

        <button
          onClick={() => speak(item.text)}
          className=" p-2 rounded-xl hover:bg-indigo-950/10 transition-colors"
        >
          <Volume2 className="w-4 h-4 text-indigo-950/70" />
        </button>
      </div>
    </motion.div>
  );
};

export default NumberCard;
