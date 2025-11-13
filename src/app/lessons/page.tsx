"use client";
import { useEffect, useState } from "react";
import { Plus, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function LessonsPage() {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);

  // popup
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [color, setColor] = useState("#A3D8F4");
  const [error, setError] = useState("");

  // Load lessons
  const loadLessons = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/lessons");
      const data = await res.json();
      setLessons(data || []);
    } catch (e) {
      console.error("LOAD ERROR:", e);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadLessons();
  }, []);

  // Add Lesson
  const addLesson = async () => {
    if (!name.trim()) {
      setError("نام درس لازم است");
      return;
    }

    const res = await fetch("/api/lessons", {
      method: "POST",
      body: JSON.stringify({ name, category, color }),
    });

    if (res.ok) {
      setShowModal(false);
      setName("");
      setCategory("");
      setColor("#A3D8F4");
      setError("");
      loadLessons();
    } else {
      setError("خطا در ثبت درس");
    }
  };

  return (
    <div className="p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <BookOpen /> مدیریت دروس
        </h1>

        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition"
        >
          <Plus size={20} /> درس جدید
        </button>
      </div>

      {/* Lessons List */}
      {loading ? (
        <p>در حال بارگذاری...</p>
      ) : lessons.length === 0 ? (
        <p className="text-gray-500">هنوز درسی ثبت نشده است</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {lessons.map((l: any) => (
            <motion.div
              key={l.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-5 shadow rounded-xl bg-white border flex flex-col gap-2"
              style={{ borderRight: `10px solid ${l.color}` }}
            >
              <h2 className="text-lg font-bold">{l.name}</h2>
              {l.category && (
                <p className="text-gray-600 text-sm">دسته‌بندی: {l.category}</p>
              )}
              <p className="text-sm text-gray-500">
                مجموع ساعت مطالعه: {l.hours ?? 0} ساعت
              </p>
            </motion.div>
          ))}
        </div>
      )}

      {/* ADD LESSON POPUP */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white p-6 rounded-xl w-96 shadow-lg"
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.7 }}
            >
              <h2 className="text-xl font-bold mb-4">افزودن درس جدید</h2>

              {/* Name */}
              <label className="block text-sm font-medium">نام درس</label>
              <input
                className="w-full p-2 border rounded-lg mb-3"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              {/* Category */}
              <label className="block text-sm font-medium">دسته‌بندی</label>
              <input
                className="w-full p-2 border rounded-lg mb-3"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />

              {/* Color */}
              <label className="block text-sm font-medium">رنگ درس</label>
              <input
                type="color"
                className="w-full h-10 p-1 rounded mb-4 cursor-pointer"
                value={color}
                onChange={(e) => setColor(e.target.value)}
              />

              {error && (
                <p className="text-red-500 text-sm mb-2">{error}</p>
              )}

              {/* Buttons */}
              <div className="flex justify-between mt-4">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-300 rounded-lg"
                >
                  لغو
                </button>

                <button
                  onClick={addLesson}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                >
                  ذخیره
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
