"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  LabelList,
} from "recharts";

const chartData = [
  { name: "빅이슈", amount: 7, label: "0.7억" },
  { name: "기아대책", amount: 75, label: "7.5억" },
  { name: "초록우산", amount: 135, label: "135억" },
];

export function PerformanceChart() {
  return (
    <div className="min-h-[300px] flex-grow">
      <ResponsiveContainer width="100%" height={300} minWidth={0}>
        <BarChart
          data={chartData}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#f3f4f6"
          />
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#6b7280", fontSize: 12 }}
            dy={10}
          />
          <YAxis hide />
          <Bar
            dataKey="amount"
            fill="#3182F6"
            radius={[4, 4, 0, 0]}
            barSize={40}
          >
            <LabelList
              dataKey="label"
              position="top"
              style={{
                fill: "#374151",
                fontSize: "12px",
                fontWeight: "bold",
              }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
