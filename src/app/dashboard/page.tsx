"use client";

import { useEffect, useState } from "react";
import { BookOpen, Clock, BarChart3, CheckCircle } from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    total: 0,
    done: 0,
    percent: 0,
    totalHours: 0,
  });
  const [chartData, setChartData] = useState<any[]>([]);

  const fetchStats = async () => {
    const res = await fetch("/api/schedule");
    const data = await res.json();

    // محاسبه آمار
    const total = data.length;
    const done = data.filter((t: any) => t.done).length;
    const percent = total ? Math.round((done / total) * 100) : 0;
    const totalHours = data.reduce(
      (acc: number, cur: any) => acc + (parseFloat(cur.duration) || 0),
      0
    );

    // داده برای نمودار خطی بر اساس روزها
    const grouped: Record<string, number> = {};
    data.forEach((t: any) => {
      if (!grouped[t.day]) grouped[t.day] = 0;
      grouped[t.day] += parseFloat(t.duration) || 0;
    });
    const lineData = Object.keys(grouped).map((day) => ({
      day,
      hours: grouped[day],
    }));

    setStats({ total, done, percent, totalHours });
    setChartData(lineData);
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const pieData = [
    { name: "انجام‌شده", value: stats.done },
    { name: "در انتظار", value: stats.total - stats.done },
  ];
  const COLORS = ["#22c55e", "#e5e7eb"];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">🏠 داشبورد اصلی</h1>

      {/* کارت‌های بالایی */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl shadow-md p-5 flex items-center justify-between border-r-4 border-blue-500">
          <div>
            <p className="text-gray-500 text-sm">کل تسک‌ها</p>
            <h2 className="text-2xl font-bold">{stats.total}</h2>
          </div>
          <BookOpen size={40} className="text-blue-500" />
        </div>

        <div className="bg-white rounded-2xl shadow-md p-5 flex items-center justify-between border-r-4 border-green-500">
          <div>
            <p className="text-gray-500 text-sm">تسک‌های انجام‌شده</p>
            <h2 className="text-2xl font-bold">{stats.done}</h2>
          </div>
          <CheckCircle size={40} className="text-green-500" />
        </div>

        <div className="bg-white rounded-2xl shadow-md p-5 flex items-center justify-between border-r-4 border-yellow-500">
          <div>
            <p className="text-gray-500 text-sm">درصد پیشرفت</p>
            <h2 className="text-2xl font-bold">{stats.percent}%</h2>
          </div>
          <BarChart3 size={40} className="text-yellow-500" />
        </div>

        <div className="bg-white rounded-2xl shadow-md p-5 flex items-center justify-between border-r-4 border-purple-500">
          <div>
            <p className="text-gray-500 text-sm">مجموع ساعات مطالعه</p>
            <h2 className="text-2xl font-bold">
              {stats.totalHours.toFixed(1)} ساعت
            </h2>
          </div>
          <Clock size={40} className="text-purple-500" />
        </div>
      </div>

      {/* نمودارها */}
      <div className="grid md:grid-cols-2 gap-6 mt-10">
        {/* نمودار دایره‌ای */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">
            درصد انجام تسک‌ها
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                outerRadius={120}
                label
                labelLine={false}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* نمودار خطی */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">
            روند ساعات مطالعه بر اساس روز
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="hours"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
