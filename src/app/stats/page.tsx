"use client";
import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

export default function StatsPage() {
  const [stats, setStats] = useState({ total: 0, done: 0, percent: 0 });

  const fetchStats = async () => {
    const res = await fetch("/api/schedule");
    const data = await res.json();
    const total = data.length;
    const done = data.filter((t: any) => t.done).length;
    const percent = total ? Math.round((done / total) * 100) : 0;
    setStats({ total, done, percent });
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const chartData = [
    { name: "انجام‌شده", value: stats.done },
    { name: "در انتظار", value: stats.total - stats.done },
  ];

  const COLORS = ["#22c55e", "#e5e7eb"];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">📊 آمار مطالعات</h1>

      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-md w-full md:w-1/2">
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                outerRadius={100}
                label
              >
                {chartData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md w-full md:w-1/2">
          <h2 className="font-bold text-lg mb-2">📘 جزئیات</h2>
          <p>تعداد کل تسک‌ها: {stats.total}</p>
          <p>انجام‌شده‌ها: {stats.done}</p>
          <p>درصد پیشرفت: {stats.percent}%</p>
        </div>
      </div>
    </div>
  );
}
