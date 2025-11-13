import { pool } from "../db";

export async function getTasks() {
  const [rows] = await pool.query("SELECT * FROM tasks ORDER BY date DESC");
  return rows;
}

export async function addTask(
  lessonId: number,
  title: string,
  duration: number,
  focusLevel: number,
  notes?: string
) {
  await pool.query(
    "INSERT INTO tasks (lesson_id, title, date, duration, focus_level, notes) VALUES (?, ?, CURDATE(), ?, ?, ?)",
    [lessonId, title, duration, focusLevel, notes || null]
  );
}
