"use client";
import { useState } from "react";

export default function AddScheduleModal({ close, refresh, editItem }) {
  const [subject, setSubject] = useState(editItem?.subject || "");
  const [topic, setTopic] = useState(editItem?.topic || "");
  const [date, setDate] = useState(editItem?.date || "");
  const [file, setFile] = useState(null);

  const submit = async () => {
    const form = new FormData();
    form.append("subject", subject);
    form.append("topic", topic);
    form.append("date", date);
    if (file) form.append("file", file);

    if (editItem) form.append("id", editItem.id);

    await fetch("/api/schedule", {
      method: editItem ? "PUT" : "POST",
      body: form,
    });

    refresh();
    close();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-96 shadow-xl">

        <h2 className="text-lg font-bold mb-4">
          {editItem ? "ویرایش برنامه" : "افزودن برنامه جدید"}
        </h2>

        <div className="flex flex-col gap-3">

          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="درس"
            className="p-2 border rounded"
          />

          <input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="موضوع"
            className="p-2 border rounded"
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="p-2 border rounded"
          />

          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <button
            onClick={submit}
            className="w-full bg-blue-600 text-white py-2 rounded-xl"
          >
            ذخیره
          </button>

          <button
            onClick={close}
            className="w-full bg-gray-200 py-2 rounded-xl"
          >
            انصراف
          </button>
        </div>
      </div>
    </div>
  );
}
