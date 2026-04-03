"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const data = [
  { month: "Nov", spend: 3800 },
  { month: "Dec", spend: 5200 },
  { month: "Jan", spend: 4100 },
  { month: "Feb", spend: 6300 },
  { month: "Mar", spend: 4800 },
  { month: "Apr", spend: 7200 },
];

export default function RevenueChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
        <defs>
          <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#6272f5" stopOpacity={0.15} />
            <stop offset="95%" stopColor="#6272f5" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 12, fill: "#9ca3af" }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 12, fill: "#9ca3af" }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
        />
        <Tooltip
          formatter={(value: number) => [`$${value.toLocaleString()}`, "Spend"]}
          contentStyle={{
            borderRadius: "8px",
            border: "1px solid #e5e7eb",
            boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.05)",
            fontSize: "13px",
          }}
        />
        <Area
          type="monotone"
          dataKey="spend"
          stroke="#6272f5"
          strokeWidth={2}
          fill="url(#colorSpend)"
          dot={false}
          activeDot={{ r: 4, fill: "#6272f5", strokeWidth: 0 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
