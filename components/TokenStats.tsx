"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type Token = {
  id: number;
  value: string;
};

export default function TokenStats({ tokens }: { tokens: Token[] }) {
  const stats: Record<number, number> = {};

  tokens.forEach((t) => {
    const len = t.value.length;
    stats[len] = (stats[len] || 0) + 1;
  });

  const data = Object.entries(stats).map(([length, count]) => ({
    length,
    count,
  }));

  return (
    <div className="mt-8">
      <h2 className="text-xl font-semibold mb-3">Token Length Distribution</h2>

      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <XAxis dataKey="length" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}