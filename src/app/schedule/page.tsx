"use client";

import { useEffect, useState } from "react";
import { Plus, Trash } from "lucide-react";
function formatDate(dateString: string) {
  const d = new Date(dateString);

  return d.toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function StudySchedule() {
  const [list, setList] = useState([]);
  const [open, setOpen] = useState(false);

  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [date, setDate] = useState("");
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const res = await fetch("/api/schedule");
    const data = await res.json();
    setList(data);
  }

  async function submitForm(e: any) {
    e.preventDefault();

    const form = new FormData();
    form.append("subject", subject);
    form.append("topic", topic);
    form.append("date", date);
    if (file) form.append("file", file);

    await fetch("/api/schedule", {
      method: "POST",
      body: form,
    });

    setOpen(false);
    await loadData();
  }

  async function deleteItem(id: number) {
    await fetch("/api/schedule", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });

    loadData();
  }

  return (
    <div className="px-6 py-4">

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold">📅 جدول مطالعه</h1>

        <button
          onClick={() => setOpen(true)}
          className="bg-blue-500 text-white px-4 py-2 rounded flex items-center gap-2"
        >
          <Plus size={18} /> افزودن
        </button>
      </div>

      {/* لیست */}
      <div className="bg-white shadow rounded p-4">
        <table className="w-full text-right">
          <thead>
            <tr className="border-b">
              <th className="p-2">تاریخ</th>
              <th className="p-2">درس</th>
              <th className="p-2">موضوع</th>
              <th className="p-2">فایل</th>
              <th className="p-2">حذف</th>
            </tr>
          </thead>

          <tbody>
            {list.map((item: any) => (
              <tr key={item.id} className="border-b">
                <td className="p-2">{formatDate(item.date)}</td>
                <td className="p-2">{item.subject}</td>
                <td className="p-2">{item.topic}</td>
                <td className="p-2 text-blue-600">
                  {item.file ? (
                    <a href={`/uploads/${item.file}`} target="_blank">دانلود</a>
                  ) : (
                    "-"
                  )}
                </td>

                <td className="p-2">
                  <button
                    onClick={() => deleteItem(item.id)}
                    className="text-red-500"
                  >
                    <Trash size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

      {/* پاپ‌آپ */}
      {open && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
          <form
            onSubmit={submitForm}
            className="bg-white p-6 rounded shadow w-96 flex flex-col gap-3"
          >
            <h2 className="text-lg font-bold mb-2">افزودن برنامه مطالعه</h2>

            <input
              placeholder="درس"
              className="border p-2 rounded"
              onChange={(e) => setSubject(e.target.value)}
            />

            <input
              placeholder="موضوع"
              className="border p-2 rounded"
              onChange={(e) => setTopic(e.target.value)}
            />

            <input
              type="date"
              className="border p-2 rounded"
              onChange={(e) => setDate(e.target.value)}
            />

            <input
              type="file"
              className="border p-2 rounded"
              onChange={(e: any) => setFile(e.target.files[0])}
            />

            <button className="bg-blue-600 text-white py-2 rounded">
              ذخیره
            </button>

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-gray-500 mt-2"
            >
              لغو
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
