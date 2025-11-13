"use client";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "شنبه", ساعت: 2 },
  { name: "یکشنبه", ساعت: 3 },
  { name: "دوشنبه", ساعت: 1.5 },
  { name: "سه‌شنبه", ساعت: 4 },
  { name: "چهارشنبه", ساعت: 2.5 },
  { name: "پنج‌شنبه", ساعت: 3 },
  { name: "جمعه", ساعت: 5 },
];

export default function ChartLine() {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="ساعت" stroke="#34d399" strokeWidth={2} dot={{ r: 4 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}
