"use client";

import { motion } from "framer-motion";

type Token = {
  id: number;
  value: string;
};

export default function TokenDisplay({ tokens }: { tokens: Token[] }) {
  return (
    <div className="flex flex-wrap gap-2 mt-4">
      {tokens.map((token, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-blue-100 border px-3 py-2 rounded"
        >
          <div className="text-sm font-semibold">{token.value}</div>
          <div className="text-xs text-gray-500">{token.id}</div>
        </motion.div>
      ))}
    </div>
  );
}