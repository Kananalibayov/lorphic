"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const data = [
  { day: "Mar 4", sessions: 580, pageviews: 1020 },
  { day: "Mar 8", sessions: 720, pageviews: 1340 },
  { day: "Mar 12", sessions: 640, pageviews: 1180 },
  { day: "Mar 16", sessions: 890, pageviews: 1650 },
  { day: "Mar 20", sessions: 1050, pageviews: 1920 },
  { day: "Mar 24", sessions: 820, pageviews: 1510 },
  { day: "Mar 28", sessions: 960, pageviews: 1780 },
  { day: "Apr 1", sessions: 1120, pageviews: 2100 },
];

export default function TrafficChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={data} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
        <XAxis
          dataKey="day"
          tick={{ fontSize: 11, fill: "#9ca3af" }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 11, fill: "#9ca3af" }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          contentStyle={{
            borderRadius: "8px",
            border: "1px solid #e5e7eb",
            fontSize: "12px",
          }}
        />
        <Legend
          wrapperStyle={{ fontSize: "12px", paddingTop: "12px" }}
          iconType="circle"
          iconSize={8}
        />
        <Line
          type="monotone"
          dataKey="sessions"
          name="Sessions"
          stroke="#6272f5"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
        />
        <Line
          type="monotone"
          dataKey="pageviews"
          name="Pageviews"
          stroke="#60b8f5"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
