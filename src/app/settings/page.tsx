"use client";
import { useState } from "react";
import { Bell, Moon, Sun } from "lucide-react";

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-xl font-bold text-gray-700 mb-4">⚙️ تنظیمات برنامه</h2>

      {/* حالت ظاهری */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {darkMode ? <Moon size={22} /> : <Sun size={22} />}
          <p className="font-medium text-gray-700">حالت شب</p>
        </div>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`px-4 py-1 rounded-full transition ${
            darkMode ? "bg-green-500 text-white" : "bg-gray-200 text-gray-600"
          }`}
        >
          {darkMode ? "فعال" : "غیرفعال"}
        </button>
      </div>

      {/* نوتیف */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Bell size={22} />
          <p className="font-medium text-gray-700">نوتیفیکیشن مرورگر</p>
        </div>
        <button
          onClick={() => setNotifications(!notifications)}
          className={`px-4 py-1 rounded-full transition ${
            notifications ? "bg-green-500 text-white" : "bg-gray-200 text-gray-600"
          }`}
        >
          {notifications ? "فعال" : "غیرفعال"}
        </button>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="font-semibold text-gray-700 mb-3">درباره‌ی StudyMate</h3>
        <p className="text-gray-600 leading-relaxed text-sm">
          StudyMate یک ابزار شخصی برای مدیریت مطالعه و پیشرفت در مسیر کنکور است.
          <br />
          نسخه فعلی: <span className="font-bold">1.0.0</span>
        </p>
      </div>
    </div>
  );
}
