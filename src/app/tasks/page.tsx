"use client";
import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";

interface Lesson {
  id: number;
  name: string;
}

interface Task {
  id: number;
  lesson_id: number;
  lesson_name: string;
  duration: number;
  focus: number;
  note?: string;
  date: string;
}

export default function TasksPage() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  const [newTask, setNewTask] = useState({
    lesson_id: "",
    duration: "",
    focus: "",
    note: "",
  });

  // 📦 گرفتن داده‌ها از دیتابیس
  useEffect(() => {
    const fetchData = async () => {
      const resLessons = await fetch("/api/lessons");
      const dataLessons = await resLessons.json();
      setLessons(dataLessons);

      const resTasks = await fetch("/api/tasks");
      const dataTasks = await resTasks.json();
      setTasks(dataTasks);

      setLoading(false);
    };
    fetchData();
  }, []);

  // ➕ افزودن جلسه جدید
  const addTask = async () => {
    if (!newTask.lesson_id || !newTask.duration || !newTask.focus)
      return alert("لطفاً همه فیلدها را پر کنید.");

    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTask),
    });

    const data = await res.json();
    if (data.error) return alert(data.error);

    const selectedLesson = lessons.find((l) => l.id === Number(newTask.lesson_id));
    setTasks([
      {
        id: data.id,
        lesson_id: Number(newTask.lesson_id),
        lesson_name: selectedLesson?.name || "",
        duration: Number(newTask.duration),
        focus: Number(newTask.focus),
        note: newTask.note,
        date: new Date().toLocaleDateString("fa-IR"),
      },
      ...tasks,
    ]);

    setNewTask({ lesson_id: "", duration: "", focus: "", note: "" });
  };

  // ❌ حذف جلسه
  const deleteTask = async (id: number) => {
    if (!confirm("از حذف این جلسه مطمئنی؟")) return;
    await fetch(`/api/tasks?id=${id}`, { method: "DELETE" });
    setTasks(tasks.filter((t) => t.id !== id));
  };

  if (loading) return <p className="text-center text-gray-500 mt-10">در حال بارگذاری...</p>;

  return (
    <div className="flex flex-col gap-6">
      {/* فرم افزودن */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="font-semibold text-gray-700 mb-4 text-lg">ثبت جلسه جدید</h2>

        <div className="flex flex-col md:flex-row gap-4">
          <select
            value={newTask.lesson_id}
            onChange={(e) => setNewTask({ ...newTask, lesson_id: e.target.value })}
            className="p-2 rounded-lg border border-gray-300 flex-1"
          >
            <option value="">انتخاب درس</option>
            {lessons.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </select>

          <input
            type="number"
            placeholder="مدت (ساعت)"
            value={newTask.duration}
            onChange={(e) => setNewTask({ ...newTask, duration: e.target.value })}
            className="p-2 rounded-lg border border-gray-300 flex-1 outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="number"
            placeholder="تمرکز (%)"
            value={newTask.focus}
            onChange={(e) => setNewTask({ ...newTask, focus: e.target.value })}
            className="p-2 rounded-lg border border-gray-300 flex-1 outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <textarea
          placeholder="یادداشت (اختیاری)"
          value={newTask.note}
          onChange={(e) => setNewTask({ ...newTask, note: e.target.value })}
          className="mt-3 w-full p-2 rounded-lg border border-gray-300 outline-none focus:ring-2 focus:ring-blue-400"
        ></textarea>

        <button
          onClick={addTask}
          className="bg-green-500 text-white px-5 py-2 mt-4 rounded-lg hover:bg-green-600 flex items-center gap-2 transition"
        >
          <Plus size={18} /> ثبت جلسه
        </button>
      </div>

      {/* جدول نمایش */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
        <h2 className="font-semibold text-gray-700 mb-4 text-lg">لیست جلسات</h2>

        <table className="w-full text-center border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="py-2">#</th>
              <th>درس</th>
              <th>مدت (ساعت)</th>
              <th>تمرکز (%)</th>
              <th>تاریخ</th>
              <th>یادداشت</th>
              <th>عملیات</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((t) => (
              <tr key={t.id} className="border-t hover:bg-gray-50">
                <td className="py-2">{t.id}</td>
                <td>{t.lesson_name}</td>
                <td>{t.duration}</td>
                <td>{t.focus}</td>
                <td>{t.date}</td>
                <td className="text-sm text-gray-600">{t.note}</td>
                <td>
                  <button
                    onClick={() => deleteTask(t.id)}
                    className="text-red-500 hover:text-red-700 transition"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
