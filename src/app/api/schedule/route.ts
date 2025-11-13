import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { writeFile } from "fs/promises";
import path from "path";

// 📌 گرفتن لیست برنامه‌ها
export async function GET() {
  try {
    const [rows] = await db.execute(
      "SELECT * FROM study_schedule ORDER BY date ASC"
    );
    return NextResponse.json(rows);
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// 📌 ایجاد برنامه جدید
export async function POST(req: Request) {
  try {
    const form = await req.formData();

    const subject = form.get("subject") as string;
    const topic = form.get("topic") as string;
    const date = form.get("date") as string;
    const file = form.get("file") as File | null;

    let fileName = null;

    // ذخیره فایل، اگر ارسال شده بود
    if (file) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const uploadDir = path.join(process.cwd(), "public", "uploads");
      const savePath = path.join(uploadDir, file.name);

      await writeFile(savePath, buffer);
      fileName = file.name;
    }

    await db.execute(
      "INSERT INTO study_schedule (subject, topic, date, file) VALUES (?, ?, ?, ?)",
      [subject, topic, date, fileName]
    );

    return NextResponse.json({ message: "Saved!" });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// 📌 حذف برنامه
export async function DELETE(req: Request) {
  try {
    const { id } = await req.json();
    await db.execute("DELETE FROM study_schedule WHERE id=?", [id]);

    return NextResponse.json({ message: "Deleted" });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
