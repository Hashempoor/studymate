import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET → دریافت لیست دروس
export async function GET() {
  try {
    const [rows] = await db.execute("SELECT * FROM lessons ORDER BY id DESC");
    return NextResponse.json(rows);
  } catch (err) {
    console.error("LESSONS GET ERROR:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

// POST → افزودن درس جدید
export async function POST(req: Request) {
  try {
    const { name, category, color } = await req.json();

    if (!name || name.trim() === "") {
      return NextResponse.json(
        { error: "نام درس الزامی است" },
        { status: 400 }
      );
    }

    await db.execute(
      "INSERT INTO lessons (name, category, color) VALUES (?, ?, ?)",
      [
        name,
        category || null,
        color || "#A3D8F4", // اگر رنگ داده نشد یک رنگ پیشفرض ثبت می‌شود
      ]
    );

    return NextResponse.json({ message: "درس با موفقیت اضافه شد" });
  } catch (err) {
    console.error("LESSONS POST ERROR:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
