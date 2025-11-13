"use client";

import { useState } from "react";

export default function AddLessonModal({ close, refresh }: any) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const submit = async () => {
    await fetch("/api/lessons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description: desc, color: "#3b82f6", icon: "book" }),
    });

    refresh();
    close();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-96 shadow-xl">
        <h2 className="text-lg font-bold mb-4">افزودن درس جدید</h2>

        <input
          type="text"
          placeholder="نام درس"
          className="w-full p-2 border rounded-lg mb-3"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="توضیحات (اختیاری)"
          className="w-full p-2 border rounded-lg mb-4"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        ></textarea>

        <div className="flex justify-end gap-3">
          <button onClick={close} className="px-4 py-2 rounded-lg bg-gray-200">
            لغو
          </button>
          <button
            onClick={submit}
            className="px-4 py-2 rounded-lg bg-blue-500 text-white"
          >
            ذخیره
          </button>
        </div>
      </div>
    </div>
  );
}
