"use client";

import {
  ResponsiveContainer,
  FunnelChart,
  Funnel,
  LabelList,
  Tooltip,
} from "recharts";

const data = [
  { name: "Visitors", value: 20380, fill: "#6272f5" },
  { name: "Engaged", value: 8150, fill: "#8098fb" },
  { name: "Leads", value: 1620, fill: "#a4bcfd" },
  { name: "Customers", value: 284, fill: "#c7d7fe" },
];

export default function ConversionChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <FunnelChart>
        <Tooltip
          formatter={(value: number, name: string) => [
            value.toLocaleString(),
            name,
          ]}
          contentStyle={{
            borderRadius: "8px",
            border: "1px solid #e5e7eb",
            fontSize: "12px",
          }}
        />
        <Funnel dataKey="value" data={data} isAnimationActive>
          <LabelList
            position="inside"
            fill="#fff"
            stroke="none"
            dataKey="name"
            style={{ fontSize: 12, fontWeight: 500 }}
          />
        </Funnel>
      </FunnelChart>
    </ResponsiveContainer>
  );
}
