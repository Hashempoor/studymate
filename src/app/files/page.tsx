"use client";
import { useEffect, useState } from "react";
import { Trash2, Upload } from "lucide-react";

interface FileItem {
  id: number;
  filename: string;
  originalname: string;
  size: number;
  uploaded_at: string;
}

export default function FilesPage() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // گرفتن فایل‌ها
  const fetchFiles = async () => {
    const res = await fetch("/api/files");
    const data = await res.json();
    setFiles(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  // آپلود فایل
  const handleUpload = async () => {
    if (!selectedFile) return alert("فایلی انتخاب نشده!");

    const formData = new FormData();
    formData.append("file", selectedFile);

    const res = await fetch("/api/files", {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      alert("فایل با موفقیت آپلود شد ✅");
      setSelectedFile(null);
      fetchFiles();
    } else {
      alert("خطا در آپلود فایل ❌");
    }
  };

  // حذف فایل
  const handleDelete = async (id: number) => {
    if (!confirm("آیا از حذف فایل مطمئنی؟")) return;
    await fetch(`/api/files?id=${id}`, { method: "DELETE" });
    fetchFiles();
  };

  if (loading) return <p className="text-center text-gray-500 mt-10">در حال بارگذاری فایل‌ها...</p>;

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-bold text-gray-700 mb-4">📂 مدیریت فایل‌ها</h1>

      {/* آپلود */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-4">
        <input
          type="file"
          onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
          className="flex-1 border border-gray-300 rounded-lg p-2"
        />
        <button
          onClick={handleUpload}
          className="bg-green-500 text-white px-5 py-2 rounded-lg hover:bg-green-600 flex items-center gap-2"
        >
          <Upload size={18} /> آپلود فایل
        </button>
      </div>

      {/* جدول فایل‌ها */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
        <h2 className="font-semibold text-gray-700 mb-4 text-lg">لیست فایل‌ها</h2>
        <table className="w-full text-center border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="py-2">#</th>
              <th>نام فایل</th>
              <th>حجم (KB)</th>
              <th>تاریخ آپلود</th>
              <th>دانلود</th>
              <th>حذف</th>
            </tr>
          </thead>
          <tbody>
            {files.map((file) => (
              <tr key={file.id} className="border-t hover:bg-gray-50">
                <td>{file.id}</td>
                <td>{file.originalname}</td>
                <td>{(file.size / 1024).toFixed(1)}</td>
                <td>{new Date(file.uploaded_at).toLocaleDateString("fa-IR")}</td>
                <td>
                  <a
                    href={`/uploads/${file.filename}`}
                    target="_blank"
                    className="text-blue-500 hover:underline"
                  >
                    مشاهده
                  </a>
                </td>
                <td>
                  <button
                    onClick={() => handleDelete(file.id)}
                    className="text-red-500 hover:text-red-700"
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
