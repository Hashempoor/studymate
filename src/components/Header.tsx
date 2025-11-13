"use client";
import { Bell, Settings } from "lucide-react";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white shadow-sm flex items-center justify-between px-6 border-b border-gray-200 z-20">
      <div className="flex items-center gap-3">
        <Settings className="text-gray-500 hover:text-gray-700 cursor-pointer" size={22} />
        <Bell className="text-gray-500 hover:text-gray-700 cursor-pointer" size={22} />
      </div>
      <h1 className="font-bold text-lg text-gray-700">StudyMate</h1>
    </header>
  );
}
