import type { NextApiRequest, NextApiResponse } from "next";
import formidable from "formidable";
import fs from "fs";
import path from "path";
import { db } from "@/lib/db";

// 🔧 غیرفعال‌کردن bodyParser چون formidable خودش فایل‌ها رو می‌خونه
export const config = {
  api: {
    bodyParser: false,
  },
};

// مسیر ذخیره فایل‌ها
const uploadDir = path.join(process.cwd(), "public", "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    try {
      const [rows] = await db.query("SELECT * FROM files ORDER BY id DESC");
      return res.status(200).json(rows);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to fetch files" });
    }
  }

  if (req.method === "POST") {
    try {
      const form = formidable({ multiples: false, uploadDir, keepExtensions: true });

      form.parse(req, async (err, fields, files) => {
        if (err) {
          console.error("Form parse error:", err);
          return res.status(500).json({ error: "Upload failed" });
        }

        const file = Array.isArray(files.file) ? files.file[0] : files.file;
        if (!file) return res.status(400).json({ error: "No file uploaded" });

        const filename = path.basename(file.filepath);
        const originalname = file.originalFilename || "unknown";
        const size = file.size || 0;

        await db.query(
          "INSERT INTO files (filename, originalname, size) VALUES (?, ?, ?)",
          [filename, originalname, size]
        );

        return res.status(200).json({ success: true, filename });
      });
    } catch (err) {
      console.error("Upload error:", err);
      return res.status(500).json({ error: "Server error" });
    }
    return;
  }

  if (req.method === "DELETE") {
    try {
      const id = req.query.id;
      if (!id) return res.status(400).json({ error: "شناسه ارسال نشده" });

      const [rows]: any = await db.query("SELECT filename FROM files WHERE id = ?", [id]);
      if (!rows.length) return res.status(404).json({ error: "فایل یافت نشد" });

      const filepath = path.join(uploadDir, rows[0].filename);
      if (fs.existsSync(filepath)) fs.unlinkSync(filepath);

      await db.query("DELETE FROM files WHERE id = ?", [id]);
      return res.status(200).json({ success: true });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to delete file" });
    }
  }

  // 🚫 در صورتی که متد پشتیبانی نشه
  return res.status(405).json({ error: "Method Not Allowed" });
}
