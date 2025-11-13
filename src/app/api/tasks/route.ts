import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// 📥 دریافت لیست جلسات
export async function GET() {
  try {
    const [rows] = await db.query(
      `SELECT t.*, l.name AS lesson_name 
       FROM tasks t 
       LEFT JOIN lessons l ON t.lesson_id = l.id 
       ORDER BY t.id DESC`
    );
    return NextResponse.json(rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch tasks" }, { status: 500 });
  }
}

// ➕ افزودن جلسه جدید
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { lesson_id, duration, focus, note } = body;

    if (!lesson_id || !duration || !focus) {
      return NextResponse.json({ error: "اطلاعات ناقص است" }, { status: 400 });
    }

    const [result]: any = await db.query(
      "INSERT INTO tasks (lesson_id, duration, focus, note, date) VALUES (?, ?, ?, ?, CURDATE())",
      [lesson_id, duration, focus, note]
    );

    return NextResponse.json({ id: result.insertId, lesson_id, duration, focus, note });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to add task" }, { status: 500 });
  }
}

// ❌ حذف جلسه
export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) return NextResponse.json({ error: "شناسه ارسال نشده" }, { status: 400 });

    await db.query("DELETE FROM tasks WHERE id = ?", [id]);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to delete task" }, { status: 500 });
  }
}
