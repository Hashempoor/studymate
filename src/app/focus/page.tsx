"use client";

import { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, Bell, Coffee } from "lucide-react";
import { motion } from "framer-motion";

export default function FocusPage() {
  const [focusMinutes, setFocusMinutes] = useState(25);
  const [breakMinutes, setBreakMinutes] = useState(5);
  const [time, setTime] = useState(focusMinutes * 60);
  const [isActive, setIsActive] = useState(false);
  const [onBreak, setOnBreak] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // فرمت نمایش زمان
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  // اجرای تایمر
  useEffect(() => {
    if (isActive && time > 0) {
      intervalRef.current = setInterval(() => setTime((prev) => prev - 1), 1000);
    } else if (time === 0) {
      clearInterval(intervalRef.current as NodeJS.Timeout);
      setIsActive(false);
      playSound();
      notify();
    }
    return () => clearInterval(intervalRef.current as NodeJS.Timeout);
  }, [isActive, time]);

  // درخواست نوتیف
  const notify = () => {
    if (!("Notification" in window)) return;
    if (Notification.permission === "granted") {
      new Notification(onBreak ? "⏰ استراحت تمام شد، وقت مطالعه‌ست!" : "☕ زمان مطالعه تمام شد، استراحت کن!");
    } else if (Notification.permission !== "denied") {
      Notification.requestPermission().then((permission) => {
        if (permission === "granted") {
          new Notification(onBreak ? "⏰ استراحت تمام شد، وقت مطالعه‌ست!" : "☕ زمان مطالعه تمام شد، استراحت کن!");
        }
      });
    }
  };

  // پخش صدای پایان
  const playSound = () => {
    const audio = new Audio("/sounds/finish.mp3");
    audio.play();
  };

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    clearInterval(intervalRef.current as NodeJS.Timeout);
    setIsActive(false);
    setTime(onBreak ? breakMinutes * 60 : focusMinutes * 60);
  };

  const switchMode = () => {
    setOnBreak(!onBreak);
    setIsActive(false);
    setTime(!onBreak ? breakMinutes * 60 : focusMinutes * 60);
  };

  const updateTimers = () => {
    if (!isActive) {
      setTime(onBreak ? breakMinutes * 60 : focusMinutes * 60);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] gap-8 text-center">
      <h1 className="text-2xl font-bold text-gray-700">
        {onBreak ? "☕ استراحت کوتاه" : "🎯 حالت تمرکز"}
      </h1>

      {/* ورودی تایمر */}
      <div className="flex flex-col md:flex-row gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-200">
        <div className="flex flex-col items-center">
          <label className="text-gray-600 text-sm mb-1">زمان تمرکز (دقیقه)</label>
          <input
            type="number"
            min={1}
            value={focusMinutes}
            onChange={(e) => setFocusMinutes(Number(e.target.value))}
            onBlur={updateTimers}
            className="border border-gray-300 rounded-lg w-24 p-1 text-center outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
        <div className="flex flex-col items-center">
          <label className="text-gray-600 text-sm mb-1">زمان استراحت (دقیقه)</label>
          <input
            type="number"
            min={1}
            value={breakMinutes}
            onChange={(e) => setBreakMinutes(Number(e.target.value))}
            onBlur={updateTimers}
            className="border border-gray-300 rounded-lg w-24 p-1 text-center outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>
      </div>

      {/* دایره تایمر */}
      <motion.div
        className="relative w-64 h-64 flex items-center justify-center rounded-full bg-gradient-to-tr from-green-300 to-blue-400 shadow-lg"
        animate={{
          scale: isActive ? 1.05 : 1,
          opacity: isActive ? 1 : 0.9,
        }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
      >
        <motion.div
          key={time}
          className="text-5xl font-extrabold text-white drop-shadow-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {formatTime(time)}
        </motion.div>
      </motion.div>

      {/* دکمه‌ها */}
      <div className="flex gap-4">
        <button
          onClick={toggleTimer}
          className="bg-green-500 text-white px-5 py-2 rounded-xl flex items-center gap-2 hover:bg-green-600 transition"
        >
          {isActive ? <Pause size={18} /> : <Play size={18} />}
          {isActive ? "توقف" : "شروع"}
        </button>

        <button
          onClick={resetTimer}
          className="bg-gray-300 text-gray-700 px-5 py-2 rounded-xl flex items-center gap-2 hover:bg-gray-400 transition"
        >
          <RotateCcw size={18} /> ریست
        </button>

        <button
          onClick={switchMode}
          className="bg-blue-500 text-white px-5 py-2 rounded-xl flex items-center gap-2 hover:bg-blue-600 transition"
        >
          {onBreak ? <Bell size={18} /> : <Coffee size={18} />}
          {onBreak ? "شروع مطالعه" : "استراحت"}
        </button>
      </div>

      <p className="text-gray-500 text-sm mt-4">
        بعد از اتمام تایمر، نوتیف و صدای ملایم پخش می‌شود 🎧
      </p>
    </div>
  );
}
