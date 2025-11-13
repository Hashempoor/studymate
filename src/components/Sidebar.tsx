"use client";
import {
  Home,
  BookOpen,
  BarChart3,
  Folder,
  Settings,
  CalendarDays,
  ClipboardList,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";

const menuItems = [
  { title: "داشبورد", icon: <Home size={20} />, link: "/" },
  { title: "📅 جدول مطالعه", icon: <CalendarDays size={20} />, link: "/schedule" },
  { title: "📘 دروس", icon: <BookOpen size={20} />, link: "/lessons" },
  { title: "📝 تسک‌ها", icon: <ClipboardList size={20} />, link: "/tasks" },
  { title: "📊 آمار", icon: <BarChart3 size={20} />, link: "/stats" },
  { title: "📂 فایل‌ها", icon: <Folder size={20} />, link: "/files" },
  { title: "⚙️ تنظیمات", icon: <Settings size={20} />, link: "/settings" },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.div
      animate={{ width: collapsed ? "80px" : "220px" }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="bg-white shadow-md fixed top-0 right-0 h-screen flex flex-col justify-between py-6 px-3 border-l border-gray-200 z-30"
    >
      <div>
        {/* لوگو و دکمه جمع‌کردن */}
        <div className="flex items-center justify-between mb-8">
          {!collapsed && (
            <h1 className="text-xl font-extrabold text-blue-600">StudyMate</h1>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="text-gray-500 hover:text-blue-700 transition"
          >
            {collapsed ? "›" : "‹"}
          </button>
        </div>

        {/* منوها */}
        <nav className="flex flex-col gap-2 text-right">
          {menuItems.map((item) => (
            <Link
              key={item.title}
              href={item.link}
              className="flex items-center justify-start gap-3 p-2 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition"
            >
              {item.icon}
              {!collapsed && <span className="font-medium">{item.title}</span>}
            </Link>
          ))}
        </nav>
      </div>

      {/* فوتر */}
      <div className="text-center text-xs text-gray-400">
        {!collapsed && <p>نسخه 1.0</p>}
      </div>
    </motion.div>
  );
}
