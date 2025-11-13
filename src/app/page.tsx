"use client";

import { useEffect, useState } from "react";
import { BarChart3, Clock, CheckCircle2, Timer, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/dashboard")
      .then((res) => res.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <p className="text-center text-gray-600 mt-20 animate-pulse">
        در حال بارگذاری داشبورد...
      </p>
    );

  const chartData = [
    { name: "شنبه", hours: 2 },
    { name: "یکشنبه", hours: 3 },
    { name: "دوشنبه", hours: 4 },
    { name: "سه‌شنبه", hours: 1 },
    { name: "چهارشنبه", hours: 5 },
    { name: "پنجشنبه", hours: 2 },
    { name: "جمعه", hours: 4 },
  ];

  return (
    <div className="p-6 pt-20">
      {/* --- عنوان صفحه --- */}
      <h2 className="text-2xl font-extrabold text-gray-800 mb-6">
        داشبورد StudyMate
      </h2>

      {/* --- کارت‌ها --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        
        {/* ساعات مطالعه امروز */}
        <motion.div whileHover={{ scale: 1.02 }}>
          <Card className="bg-white/70 backdrop-blur-xl shadow-lg border border-blue-100">
            <CardContent className="flex items-center justify-between p-6">
              <div>
                <p className="text-gray-500 text-sm">ساعات مطالعه امروز</p>
                <h2 className="text-3xl font-bold text-blue-600">
                  {data.todayHours} ساعت
                </h2>
              </div>
              <Clock size={48} className="text-blue-500" />
            </CardContent>
          </Card>
        </motion.div>

        {/* میانگین تمرکز */}
        <motion.div whileHover={{ scale: 1.02 }}>
          <Card className="bg-white/70 backdrop-blur-xl shadow-lg border border-blue-100">
            <CardContent className="flex items-center justify-between p-6">
              <div>
                <p className="text-gray-500 text-sm">میانگین تمرکز امروز</p>
                <h2 className="text-3xl font-bold text-blue-600">
                  {data.focusAvg}% 
                </h2>
              </div>
              <Timer size={48} className="text-blue-400" />
            </CardContent>
          </Card>
        </motion.div>

        {/* آمار تسک‌ها */}
        <motion.div whileHover={{ scale: 1.02 }}>
          <Card className="bg-white/70 backdrop-blur-xl shadow-lg border border-blue-100">
            <CardContent className="flex items-center justify-between p-6">
              <div>
                <p className="text-gray-500 text-sm">وضعیت تسک‌های امروز</p>
                <h2 className="text-lg font-semibold text-gray-800">
                  ✔ {data.tasks.completed} انجام‌شده  
                  <br />
                  🟦 {data.tasks.progress} درحال انجام  
                  <br />
                  ❌ {data.tasks.pending} انجام‌نشده
                </h2>
              </div>
              <CheckCircle2 size={48} className="text-green-500" />
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* --- نمودار --- */}
      <Card className="bg-white/70 backdrop-blur-xl shadow-lg border border-blue-100 p-4">
        <h3 className="text-lg font-bold text-gray-700 mb-4 flex items-center gap-2">
          <TrendingUp className="text-blue-600" />
          نمودار پیشرفت هفتگی
        </h3>

        <div className="w-full h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="name" stroke="#6b7280" />
              <Tooltip />
              <Bar dataKey="hours" fill="#60a5fa" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
