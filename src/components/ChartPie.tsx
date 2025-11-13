"use client";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "ریاضی", value: 30 },
  { name: "فیزیک", value: 25 },
  { name: "شیمی", value: 20 },
  { name: "زبان", value: 25 },
];

const COLORS = ["#A3D8F4", "#9EE6CF", "#FFD580", "#EAB8E4"];

export default function ChartPie() {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
          label
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
}
